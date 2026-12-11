import * as React from "react"
import Image from "next/image"

import { cn } from "@/lib/utils"

interface FramedImageProps extends React.ComponentProps<typeof Image> {
  /** Classes for the frame around the picture, rather than the picture. */
  frameClassName?: string
}

/**
 * A photograph in the site's frame: a hairline pane with a little air around
 * the picture, and the picture clipped inside it.
 *
 * The radii are on the token scale rather than arbitrary rems, and the frame
 * is a border rather than a white-on-white gradient that only showed up as a
 * shadow.
 */
function FramedImage({
  className,
  frameClassName,
  alt,
  ...props
}: FramedImageProps) {
  return (
    <div
      data-slot="framed-image"
      className={cn(
        "relative rounded-3xl border bg-card p-2 shadow-sm",
        frameClassName,
      )}
    >
      <div className="relative overflow-hidden rounded-2xl">
        <Image
          alt={alt}
          className={cn("h-auto w-full object-cover", className)}
          {...props}
        />
      </div>
    </div>
  )
}

export { FramedImage }
