'use client';

import { useState } from 'react';
import Image from 'next/image';
import type { ImageAsset } from '@/data/imageAssets';

export function BrandImage({
  asset,
  className = '',
  imgClassName = '',
  fill = false,
  priority = false,
  sizes,
}: {
  asset: ImageAsset;
  className?: string;
  imgClassName?: string;
  fill?: boolean;
  priority?: boolean;
  sizes?: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={asset.alt}
        className={`flex items-center justify-center bg-brand-navy text-center text-xs font-medium text-white p-3 ${
          fill ? 'absolute inset-0 h-full w-full' : 'min-h-[120px] w-full'
        } ${className}`}
      >
        {asset.slotLabel}
      </div>
    );
  }

  if (fill) {
    const fitClass = imgClassName.includes('object-contain') ? '' : 'object-cover';
    return (
      <Image
        src={asset.src}
        alt={asset.alt}
        fill
        priority={priority}
        sizes={sizes ?? '(max-width: 768px) 100vw, 50vw'}
        className={`${fitClass} ${imgClassName}`.trim()}
        onError={() => setFailed(true)}
      />
    );
  }

  return (
    <Image
      src={asset.src}
      alt={asset.alt}
      width={asset.width}
      height={asset.height}
      priority={priority}
      sizes={sizes}
      className={`h-auto w-full object-cover ${imgClassName}`}
      onError={() => setFailed(true)}
    />
  );
}
