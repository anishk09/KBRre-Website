'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';

import { PropertyImageFallback } from '@/components/properties/property-image-fallback';

type PropertyPhotoProps = {
  src?: string;
  alt: string;
  /** Asset type, used to pick the fallback's icon. */
  type?: string;
  sizes: string;
  priority?: boolean;
  scrim?: boolean;
  className?: string;
  fallbackClassName?: string;
};

/**
 * Fills its positioned parent with a property photo. A missing link and a link that
 * fails to load both show the same "photography pending" treatment.
 */
export function PropertyPhoto({
  src,
  alt,
  type,
  sizes,
  priority = false,
  scrim = true,
  className = 'object-cover',
  fallbackClassName = '',
}: PropertyPhotoProps) {
  const url = src?.trim() ?? '';
  const [failed, setFailed] = useState(false);

  useEffect(() => setFailed(false), [url]);

  if (!url || failed) {
    return (
      <div className="absolute inset-0">
        <PropertyImageFallback type={type} className={fallbackClassName} />
      </div>
    );
  }

  return (
    <>
      <div className="absolute inset-0 bg-brand-dark-light" aria-hidden="true" />
      <Image
        src={url}
        alt={alt}
        fill
        priority={priority}
        sizes={sizes}
        className={className}
        onError={() => setFailed(true)}
        unoptimized
      />
      {scrim && <div className="image-scrim" aria-hidden="true" />}
    </>
  );
}
