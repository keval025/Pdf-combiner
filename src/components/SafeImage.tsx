"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";

/**
 * next/image that fails gracefully: if the file can't load, the wood-toned backdrop of the
 * parent shows instead of a broken-image icon. Put it inside a `relative bg-wood` box.
 */
export default function SafeImage({ alt, className = "", ...props }: ImageProps) {
  const [failed, setFailed] = useState(false);
  if (failed) return null;
  return <Image alt={alt} className={className} onError={() => setFailed(true)} {...props} />;
}
