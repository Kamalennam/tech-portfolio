import type { ImageAsset } from "../data";

function Figure({ image }: { image: ImageAsset }) {
  return (
    <figure className="min-w-0">
      <img
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        loading="lazy"
        decoding="async"
        className="h-auto w-full border border-line bg-surface"
      />
      {image.caption ? <figcaption className="mt-2 text-sm text-muted">{image.caption}</figcaption> : null}
    </figure>
  );
}

export function ScreenshotGallery({ images }: { images: readonly ImageAsset[] }) {
  const valid = images.filter((image) => image.src.trim() && image.alt.trim());
  if (valid.length === 0) return null;
  return (
    <div className="grid gap-5 sm:grid-cols-2">
      {valid.map((image) => (
        <Figure key={image.src} image={image} />
      ))}
    </div>
  );
}

export function DiagramFigure({ image }: { image: ImageAsset }) {
  if (!image.src.trim() || !image.alt.trim()) return null;
  return <Figure image={image} />;
}
