"use client";

import Image from "next/image";
import { useState } from "react";
import type { ImageSlot } from "@/data/images";
import { getImageSrc, aspectClasses } from "@/lib/images";
import { cn } from "@/lib/utils";

interface SlotImageProps {
  slot: ImageSlot;
  className?: string;
  imgClassName?: string;
  fill?: boolean;
  width?: number;
  height?: number;
  sizes?: string;
  reveal?: boolean;
  unoptimized?: boolean;
}

export function SlotImage({
  slot,
  className,
  imgClassName,
  fill = true,
  width = 1200,
  height = 800,
  sizes = "(max-width: 768px) 100vw, 50vw",
  reveal = false,
  unoptimized = false,
}: SlotImageProps) {
  const [loaded, setLoaded] = useState(false);
  const src = getImageSrc(slot);

  if (!fill) {
    return (
      <div className={cn("relative overflow-hidden bg-charcoal-soft", className)}>
        <Image
          src={src}
          alt={slot.alt}
          width={width}
          height={height}
          sizes={sizes}
          priority={slot.priority}
          unoptimized={unoptimized}
          onLoad={() => setLoaded(true)}
          className={cn(
            "h-auto w-full object-cover transition-all duration-[1.2s]",
            reveal && !loaded && "scale-110 opacity-0",
            reveal && loaded && "scale-100 opacity-100",
            imgClassName
          )}
        />
      </div>
    );
  }

  return (
    <div
      className={cn(
        "relative overflow-hidden bg-charcoal-soft",
        !className?.includes("aspect") && aspectClasses[slot.aspect],
        className
      )}
    >
      <Image
        src={src}
        alt={slot.alt}
        fill
        sizes={sizes}
        priority={slot.priority}
        unoptimized={unoptimized}
        onLoad={() => setLoaded(true)}
        className={cn(
          "object-cover transition-all duration-[1.2s]",
          reveal && !loaded && "scale-110 opacity-0",
          reveal && loaded && "scale-100 opacity-100",
          imgClassName
        )}
      />
    </div>
  );
}