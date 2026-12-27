import Image, { type ImageProps } from "next/image";

import { cn } from "@/lib/utils";
import type { Screenshot } from "@/content/screenshots";

/**
 * A screenshot in the visitor's theme. Both versions are in the page and CSS
 * shows one, so it follows the theme toggle at once. They must stay lazy: a
 * browser skips a lazy image that is hidden, but would download an eager or
 * preloaded one. For a picture at the top of a page, set `fetchPriority`.
 *
 * The files are saved close to lossless, so this quality is the only real
 * compression a screenshot goes through.
 */
export function ThemedImage({
  image,
  alt,
  className,
  ...props
}: Omit<ImageProps, "src" | "quality" | "preload" | "loading" | "priority"> & { image: Screenshot }) {
  return (
    <>
      <Image {...props} quality={90} src={image.light} alt={alt} className={cn(className, "dark:hidden")} />
      <Image {...props} quality={90} src={image.dark} alt={alt} className={cn(className, "hidden dark:block")} />
    </>
  );
}
