import type { WorkImage } from "@/data/works";

export function WorkFigure({ image }: { image: WorkImage }) {
  return (
    <figure>
      <img
        src={image.src}
        alt={image.alt}
        width={1400}
        height={788}
        className="w-full border border-line"
      />
      <figcaption className="mt-3 text-sm leading-6 text-muted">{image.caption}</figcaption>
    </figure>
  );
}
