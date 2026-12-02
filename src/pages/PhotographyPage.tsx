import { useLocation } from "react-router";
import { type CSSProperties } from "react";
import { galleryRows } from "./galleryPhotos";
import "./photography.css";

const formats = {
  landscape: [3, 2, "Landscape"],
  portrait: [2, 3, "Portrait"],
  panorama: [65, 24, "Panorama"],
} as const;

const expandedEntries = new Set<string>();

export default function PhotographyPage() {
  const { key } = useLocation();
  const hasPhotos = galleryRows.length > 0;

  return (
    <main
      id="main"
      className={`site-width photography${hasPhotos ? "" : " photography--empty"}`}
      tabIndex={-1}
    >
      <header className="photography-intro">
        <h1>Photography</h1>
        {!hasPhotos && <p>No photos have been published yet.</p>}
      </header>

      {hasPhotos ? (
        <section className="photo-gallery" aria-label="Photo gallery">
          {galleryRows.map((row, rowIndex) => {
            const proportions = row.map(({ width, height }) => width / height);
            const total = proportions.reduce((sum, ratio) => sum + ratio, 0);
            const columns = proportions
              .map((ratio) => `minmax(0, ${ratio}fr)`)
              .join(" ");

            return (
              <div
                className="photo-gallery-row"
                key={row[0].src}
                style={{ "--gallery-columns": columns } as CSSProperties}
              >
                {row.map(({ src, srcSet, alt, width, height }, index) => {
                  const share = proportions[index] / total;
                  const sizes = `(max-width: 38rem) calc(100vw - 2rem), (max-width: 72.5rem) ${Math.round(share * 100)}vw, ${Math.round(share * 1120)}px`;
                  return (
                    <img
                      key={src}
                      src={src}
                      srcSet={srcSet}
                      sizes={srcSet ? sizes : undefined}
                      alt={alt}
                      width={width}
                      height={height}
                      loading={rowIndex === 0 ? "eager" : "lazy"}
                      fetchPriority={rowIndex === 0 ? "high" : undefined}
                      decoding="async"
                    />
                  );
                })}
              </div>
            );
          })}
        </section>
      ) : (
        <details
          key={key}
          className="photography-framing"
          open={expandedEntries.has(key)}
          onToggle={(event) => {
            if (event.currentTarget.open) expandedEntries.add(key);
            else expandedEntries.delete(key);
          }}
        >
          <summary>Photo aspect ratios</summary>
          <p>Photos will be shown in their original proportions.</p>
          <ul>
            {Object.entries(formats).map(([format, [width, height, label]]) => (
              <li key={format}>
                <span
                  className={`photo-format photo-format--${format}`}
                  aria-hidden="true"
                />
                <span className="photo-format-label">
                  {label}
                  <span>
                    {width}:{height}
                  </span>
                </span>
              </li>
            ))}
          </ul>
        </details>
      )}
    </main>
  );
}
