import { useState } from 'react';
import { media } from '@/data/media';

interface DishPhotoProps {
  src?: string;
  alt: string;
  className?: string;
}

/** Dish photo. Shows the Kalpvruksha logo while a dish has no photo of its own. */
export default function DishPhoto({ src, alt, className = '' }: DishPhotoProps) {
  const [failed, setFailed] = useState(false);

  return (
    <div className={`relative aspect-[4/3] overflow-hidden bg-bonedeep ${className}`}>
      {src && !failed ? (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          onError={() => setFailed(true)}
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      ) : (
        <div className="absolute inset-0 flex items-center justify-center">
          <img
            src={media.logo}
            alt=""
            loading="lazy"
            className="h-24 w-24 rounded-full object-cover shadow-[0_8px_30px_rgba(20,20,20,0.10)]"
          />
        </div>
      )}
    </div>
  );
}
