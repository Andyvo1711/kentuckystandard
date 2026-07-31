"use client";

import { useState } from "react";
import Image from "next/image";
import { getSafeImage } from "@/lib/utils";

interface SafeImageProps {
  src?: string;
  alt: string;
  fill?: boolean;
  width?: number;
  height?: number;
  className?: string;
  sizes?: string;
  priority?: boolean;
}

export default function SafeImage({
  src,
  alt,
  fill,
  width,
  height,
  className,
  sizes,
  priority,
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);
  const { src: safeSrc, isPlaceholder } = getSafeImage(src);
  const finalSrc = failed ? "/placeholder-image.svg" : safeSrc;
  const finalUnoptimized = failed || isPlaceholder;

  if (fill) {
    return (
      <Image
        src={finalSrc}
        alt={alt}
        fill
        sizes={sizes ?? "100vw"}
        className={className}
        unoptimized={finalUnoptimized}
        priority={priority}
        onError={() => setFailed(true)}
      />
    );
  }

  return (
    <Image
      src={finalSrc}
      alt={alt}
      width={width ?? 800}
      height={height ?? 600}
      sizes={sizes}
      className={className}
      unoptimized={finalUnoptimized}
      priority={priority}
      onError={() => setFailed(true)}
    />
  );
}
