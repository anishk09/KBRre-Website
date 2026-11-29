'use client';

import NextImage, { type ImageProps } from 'next/image';
import { useEffect, useState } from 'react';

/** Brand image shown when a property photo fails to load. */
export const IMAGE_FALLBACK_SRC = '/images/brand-placeholder.svg';

/**
 * Drop-in replacement for next/image. If the source fails to load (for example a
 * third-party host blocking hotlinked photos), it swaps to the brand placeholder
 * instead of leaving an empty box.
 */
type SafeImageProps = ImageProps & {
  /** Image to use if `src` fails; defaults to the brand placeholder. */
  fallbackSrc?: string;
};

export default function SafeImage({
  src,
  onError,
  fallbackSrc = IMAGE_FALLBACK_SRC,
  ...props
}: SafeImageProps) {
  const [currentSrc, setCurrentSrc] = useState(src);

  useEffect(() => {
    setCurrentSrc(src);
  }, [src]);

  return (
    <NextImage
      {...props}
      src={currentSrc}
      onError={(event) => {
        if (currentSrc !== fallbackSrc) {
          setCurrentSrc(fallbackSrc);
        }
        onError?.(event);
      }}
    />
  );
}
