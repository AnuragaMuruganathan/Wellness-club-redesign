import { getMedia } from "@/lib/media";

type ResponsiveImageProps = {
  name: string;
  alt: string;
  sizes: string;
  className?: string;
  priority?: boolean;
};

export default function ResponsiveImage({ name, alt, sizes, className = "", priority = false }: ResponsiveImageProps) {
  const media = getMedia(name);
  const srcSet = media.variants.map((variant) => `${variant.src} ${variant.width}w`).join(", ");

  return (
    <img
      src={media.fallback}
      srcSet={srcSet}
      sizes={sizes}
      width={media.width}
      height={media.height}
      alt={alt}
      className={className}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding="async"
    />
  );
}
