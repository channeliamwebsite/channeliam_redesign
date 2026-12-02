import { useState } from 'react';
import { Newspaper } from 'lucide-react';

interface EditorialImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'eager' | 'lazy';
}

export function EditorialImage({
  src,
  alt,
  className = 'h-full w-full object-cover',
  loading = 'eager',
}: EditorialImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#F1F1F1] via-[#FAF9F7] to-[#E7E5E4] text-[#171717]/60 ${className}`}
      >
        <Newspaper className="h-8 w-8 text-[#D71920]/70 mb-2" strokeWidth={1.5} />
        <span className="px-4 text-center text-xs font-medium tracking-wide">
          Channeliam Editorial
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
