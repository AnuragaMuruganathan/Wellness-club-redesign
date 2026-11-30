import manifest from "./media-manifest.json";

type MediaEntry = {
  width: number;
  height: number;
  fallback: string;
  variants: { src: string; width: number }[];
};

const images = manifest.images as Record<string, MediaEntry>;

export function getMedia(name: string): MediaEntry {
  const entry = images[name];
  if (!entry) throw new Error(`Unknown media asset: ${name}`);
  return entry;
}

export const heroVideoSrc = manifest.video;
