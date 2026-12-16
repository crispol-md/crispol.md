"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";

// Keep the last decoded photo painted underneath the requested one.
// React preserves the image element across promotion by its URL key.
export function PhotoTransition({
  src,
  alt,
  direction = 1,
  preload,
  ...props
}: Omit<ImageProps, "src" | "fill"> & { src: string; direction?: number }) {
  const [shown, setShown] = useState(src);
  return (shown === src ? [src] : [shown, src]).map((url) => (
    <Image
      {...props}
      fill
      key={url}
      src={url}
      alt={url === src ? alt : ""}
      preload={preload && url === src}
      data-photo={url === shown ? "shown" : "pending"}
      onLoad={({ currentTarget: img }) => {
        if (!img.isConnected || img.dataset.photo !== "pending") return;
        const promote = () => {
          if (img.isConnected) setShown(url);
        };
        if (
          matchMedia("(prefers-reduced-motion: reduce)").matches ||
          !img.animate
        )
          return promote();
        const animation = img.animate(
          [
            { opacity: 0, translate: direction * 1.8 + "% 0" },
            { opacity: 1, translate: "0 0" },
          ],
          {
            duration: 360,
            easing: "cubic-bezier(.22,.75,.22,1)",
            fill: "forwards",
          },
        );
        animation.onfinish = () => {
          img.style.opacity = "1";
          promote();
          animation.cancel();
        };
      }}
    />
  ));
}
