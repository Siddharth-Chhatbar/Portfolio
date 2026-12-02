import { readdir, readFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { imageMeta } from "image-meta";
import type { Plugin } from "vite";

const moduleId = "virtual:photo-catalog";
const resolvedId = `\0${moduleId}`;
const imageExtension = /\.(?:jpe?g|png|webp|avif)$/i;
const filenameOrder = new Intl.Collator("en", {
  numeric: true,
  sensitivity: "base",
});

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
          const { width, height, orientation } = imageMeta(
            await readFile(join(directory, file)),
          );
          if (!width || !height) throw new Error("Missing dimensions");
          const rotated =
            orientation !== undefined && orientation >= 5 && orientation <= 8;
          photos.push({
            file,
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
