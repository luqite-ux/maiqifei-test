'use client';

import { useState } from 'react';
import Image from 'next/image';

interface ProductGalleryProps {
  images: string[];
  productName: string;
}

export function ProductGallery({ images, productName }: ProductGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="flex flex-col gap-4">
      {/* Main image */}
      <div
        className="relative aspect-[4/5] bg-[#f2ede4] overflow-hidden"
        style={{
          boxShadow:
            '0 20px 60px rgba(26,18,8,0.12), inset 0 1px 0 rgba(255,253,249,0.8)',
        }}
      >
        <Image
          src={images[activeIndex] ?? images[0]}
          alt={`${productName} — image ${activeIndex + 1}`}
          fill
          className="object-cover transition-opacity duration-300"
          priority
          sizes="(max-width: 768px) 100vw, 50vw"
        />
      </div>

      {/* Thumbnails */}
      {images.length > 1 && (
        <div className="flex gap-3" role="tablist" aria-label="Product images">
          {images.map((img, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setActiveIndex(i)}
              role="tab"
              aria-selected={activeIndex === i}
              aria-label={`View image ${i + 1} of ${images.length}`}
              className={`relative w-20 h-24 bg-[#f2ede4] overflow-hidden border-2 transition-colors ${
                activeIndex === i
                  ? 'border-[#b8975a]'
                  : 'border-transparent hover:border-[#b8975a]/40'
              }`}
            >
              <Image
                src={img}
                alt=""
                fill
                className="object-cover"
                sizes="80px"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
