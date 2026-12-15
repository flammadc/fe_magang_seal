"use client";

import Image from "next/image";
import { useState } from "react";
import { NewspaperIcon } from "./Icons";

export default function SafeImage({
  src,
  alt,
  sizes = "100vw",
  priority = false,
  className = "object-cover",
}) {
  const [failedSrc, setFailedSrc] = useState(null);
  const failed = Boolean(src) && failedSrc === src;

  if (!src || failed) {
    return (
      <div
        className="absolute inset-0 flex items-center justify-center bg-line-soft text-[#C2C2C2]"
        aria-hidden="true"
      >
        <NewspaperIcon className="h-8 w-8" />
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt || ""}
      fill
      sizes={sizes}
      priority={priority}
      className={className}
      onError={() => setFailedSrc(src)}
    />
  );
}
