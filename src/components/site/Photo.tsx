import Image from "next/image";
import type { PhotoKind } from "@/data/fleet";

export function Photo({
  src,
  alt,
  priority = false,
  sizes,
  className = "",
  imageClassName = "",
}: {
  src: string;
  alt: string;
  kind?: PhotoKind;
  priority?: boolean;
  sizes: string;
  className?: string;
  imageClassName?: string;
  label?: "bl" | "tr";
}) {
  const position = className.includes("absolute") ? "" : "relative";
  return (
    <figure className={`photo-zoom ${position} h-full w-full overflow-hidden ${className}`}>
      <Image
        src={src}
        alt={alt}
        fill
        quality={90}
        priority={priority}
        sizes={sizes}
        className={`object-cover ${imageClassName}`}
      />
    </figure>
  );
}
