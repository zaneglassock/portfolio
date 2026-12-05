import Image, { type StaticImageData } from "next/image";
import type { ReactNode } from "react";

/** The figure and part pieces the interactives' project notes use. */
export function Figure({
  n,
  caption,
  image,
  alt,
  crop,
  children,
}: {
  n: number;
  caption: ReactNode;
  image?: StaticImageData;
  alt?: string;
  /** Crop a tall photograph to a landscape frame, keeping the given vertical focus (0–100). */
  crop?: number;
  children?: ReactNode;
}) {
  return (
    <figure className="my-10">
      {image ? (
        <Image
          src={image}
          alt={alt ?? ""}
          sizes="(min-width: 768px) 720px, 100vw"
          placeholder="blur"
          className={crop === undefined ? "h-auto w-full" : "aspect-[4/3] w-full object-cover"}
          style={crop === undefined ? undefined : { objectPosition: `50% ${crop}%` }}
        />
      ) : (
        children
      )}
      <figcaption className="measure mt-3 font-sans text-sm leading-relaxed text-ink-muted">
        <span className="text-ink">Fig. {n}.</span> {caption}
      </figcaption>
    </figure>
  );
}

export function Part({ title, children }: { title: string; children: ReactNode }) {
  const id = title.toLowerCase().replace(/\W+/g, "-");
  return (
    <section aria-labelledby={id} className="measure mt-12">
      <h2 id={id} className="text-xl">
        {title}
      </h2>
      <div className="mt-3 space-y-4 text-[1.06rem] leading-relaxed">{children}</div>
    </section>
  );
}
