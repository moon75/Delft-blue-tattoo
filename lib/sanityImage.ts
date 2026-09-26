import type { StaticImageData } from "next/image";
import imageUrlBuilder from "@sanity/image-url";
import { sanityClient } from "./sanity";

const builder = imageUrlBuilder(sanityClient);

export function urlFor(source: any) {
  return builder.image(source);
}

/**
 * Props for next/image: the photo uploaded in the Studio when there is one,
 * otherwise the built-in photo. Pass `fill` for images that fill their box.
 */
export function cmsImageProps(image: any, fallback: StaticImageData, width: number, fill = false) {
  const ref: string | undefined = image?.asset?._ref;
  if (!ref) return { src: fallback };
  const src = urlFor(image).width(width).auto("format").url();
  if (fill) return { src, unoptimized: true };
  // Asset ids look like image-<hash>-<width>x<height>-<ext>
  const [w, h] = (ref.split("-")[2] ?? "").split("x").map(Number);
  return { src, unoptimized: true, width, height: w && h ? Math.round((width * h) / w) : width };
}
