import { cn } from "@/lib/utils";
import { ParallaxImage } from "@/components/animations/parallax-image";

/**
 * Photos side by side from md (one per row on phones), with the slow
 * parallax effect on desktop. Any number of images; odd counts leave the
 * last one on its own row.
 */
export function ImageGrid({
  images,
  className,
}: {
  images: { src: string; alt: string }[];
  className?: string;
}) {
  return (
    <div
      className={cn("grid gap-4 md:grid-cols-2 lg:gap-8 2xl:gap-12", className)}
    >
      {images.map((image, index) => (
        <div
          key={index}
          className="relative aspect-[4/3] overflow-hidden rounded-md 2xl:aspect-[4/4]"
        >
          <ParallaxImage
            src={image.src}
            alt={image.alt}
            className="absolute inset-0 rounded-md object-cover"
          />
        </div>
      ))}
    </div>
  );
}
