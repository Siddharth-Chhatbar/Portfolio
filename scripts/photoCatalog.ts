import { readdir, readFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import exifr from "exifr";
import { imageMeta } from "image-meta";
import type { Plugin } from "vite";

const moduleId = "virtual:photo-catalog";
const resolvedId = `\0${moduleId}`;
const imageExtension = /\.(?:jpe?g|png|webp|avif)$/i;
const filenameOrder = new Intl.Collator("en", {
  numeric: true,
  sensitivity: "base",
});

async function photoDetails(data: Buffer): Promise<string[]> {
  // Only include the camera and exposure fields intended for public display.
  const tags = await exifr.parse(data, {
    gps: false,
    reviveValues: false,
    pick: ["Model", "LensModel", "DateTimeOriginal", "FocalLength", "FNumber", "ExposureTime", "ISO"],
  }).catch(() => undefined);
  if (!tags) return [];

  const details: string[] = [];
  const date = /^(\d{4}):(\d{2})/.exec(tags.DateTimeOriginal);
  if (date) {
    details.push(new Date(Number(date[1]), Number(date[2]) - 1).toLocaleDateString("en", {
      month: "long", year: "numeric",
    }));
  }
  for (const name of [tags.Model, tags.LensModel]) {
    if (typeof name === "string" && name.trim()) details.push(name.trim());
  }
  const exposure = [];
  if (tags.FocalLength) exposure.push(`${tags.FocalLength} mm`);
  if (tags.FNumber) exposure.push(`f/${tags.FNumber}`);
  const seconds = tags.ExposureTime;
  if (seconds > 0) exposure.push(seconds < 1 ? `1/${Math.round(1 / seconds)} s` : `${seconds} s`);
  if (tags.ISO) exposure.push(`ISO ${tags.ISO}`);
  if (exposure.length) details.push(exposure.join("   "));
  return details;
}

export default function photoCatalog(): Plugin {
  let directory: string;

  return {
    name: "photo-catalog",
    configResolved(config) {
      directory = join(config.publicDir, "photos");
    },
    resolveId(id) {
      if (id === moduleId) return resolvedId;
    },
    async load(id) {
      if (id !== resolvedId) return;
      const entries = await readdir(directory, { withFileTypes: true }).catch(
        (error: NodeJS.ErrnoException) => {
          if (error.code === "ENOENT") return [];
          throw error;
        },
      );
      const files = entries
        .filter((entry) => entry.isFile() && imageExtension.test(entry.name))
        .map((entry) => entry.name)
        .sort(filenameOrder.compare);

      const photos = [];
      for (const file of files) {
        try {
          const bytes = await readFile(join(directory, file));
          const { width, height, orientation } = imageMeta(bytes);
          if (!width || !height) throw new Error("Missing dimensions");
          const rotated =
            orientation !== undefined && orientation >= 5 && orientation <= 8;
          photos.push({
            file,
            details: await photoDetails(bytes),
            width: rotated ? height : width,
            height: rotated ? width : height,
          });
        } catch {
          this.warn(
            `Could not read photo dimensions for ${file}. Skipping this file.`,
          );
        }
      }

      return `export default ${JSON.stringify(photos)};`;
    },
    configureServer(server) {
      server.watcher.on("all", (event, file) => {
        const photoChanged =
          ["add", "change", "unlink"].includes(event) &&
          dirname(file) === directory &&
          imageExtension.test(file);
        const folderChanged =
          ["addDir", "unlinkDir"].includes(event) && file === directory;
        if (!photoChanged && !folderChanged) return;

        const catalog = server.moduleGraph.getModuleById(resolvedId);
        if (catalog) server.moduleGraph.invalidateModule(catalog);
        server.ws.send({ type: "full-reload" });
      });
    },
  };
}
