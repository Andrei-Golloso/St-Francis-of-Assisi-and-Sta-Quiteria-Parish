import React, { useState } from 'react';
import {
  VERIFIED_MEDIA,
  type ParishMediaId,
  type ParishMediaItem,
} from '../data/verifiedMedia';

export interface ParishImageProps {
  mediaId?: ParishMediaId;
  media?: ParishMediaItem;
  alt?: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  showCaption?: boolean;
  captionClassName?: string;
}

export const ParishImage: React.FC<ParishImageProps> = ({
  mediaId,
  media,
  alt,
  className = '',
  imgClassName = 'w-full h-full object-cover',
  priority = false,
  showCaption = false,
  captionClassName = 'mt-2 text-sm text-charcoal-muted leading-snug',
}) => {
  const [hasError, setHasError] = useState(false);

  const resolvedMedia: ParishMediaItem | undefined =
    media ?? (mediaId ? VERIFIED_MEDIA[mediaId] : undefined);

  if (!resolvedMedia) {
    return null;
  }

  const resolvedAlt = alt ?? resolvedMedia.alt;

  return (
    <figure className={`m-0 ${className}`}>
      {!hasError ? (
        <img
          src={resolvedMedia.src}
          alt={resolvedAlt}
          width={resolvedMedia.width}
          height={resolvedMedia.height}
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          onError={() => setHasError(true)}
          className={imgClassName}
        />
      ) : (
        <div
          role="img"
          aria-label={resolvedAlt}
          className="flex h-full min-h-[180px] w-full flex-col items-center justify-center border border-sandstone bg-linen px-6 py-8 text-center"
        >
          <svg
            viewBox="0 0 240 150"
            className="h-24 w-40 text-umber"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <path d="M120 12V30M113 19H127" stroke="#B8860B" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M96 46C96 35 107 28 120 28C133 28 144 35 144 46H96Z" fill="#1B4332" fillOpacity="0.18" stroke="#1B4332" strokeWidth="2" />
            <path d="M52 72L120 44L188 72H52Z" fill="#3E2723" fillOpacity="0.1" stroke="#3E2723" strokeWidth="2" strokeLinejoin="round" />
            <rect x="60" y="72" width="120" height="62" fill="#FBF8F3" stroke="#3E2723" strokeWidth="2" />
            <circle cx="120" cy="88" r="9" stroke="#B8860B" strokeWidth="2" fill="#F7F0DC" />
            <path d="M106 134V112C106 104.268 112.268 98 120 98C127.732 98 134 104.268 134 112V134" fill="#3E2723" fillOpacity="0.15" stroke="#3E2723" strokeWidth="2" />
            <rect x="76" y="96" width="14" height="24" rx="7" stroke="#3E2723" strokeWidth="1.75" />
            <rect x="150" y="96" width="14" height="24" rx="7" stroke="#3E2723" strokeWidth="1.75" />
            <line x1="36" y1="134" x2="204" y2="134" stroke="#3E2723" strokeWidth="2" />
          </svg>
          <p className="mt-3 font-serif text-base font-semibold text-umber">
            {resolvedMedia.title}
          </p>
          <p className="mt-1 text-xs text-charcoal-muted">
            St. Francis of Assisi and Sta. Quiteria Parish · Tullahan Road, Baesa
          </p>
        </div>
      )}

      {showCaption && (
        <figcaption className={captionClassName}>{resolvedMedia.caption}</figcaption>
      )}
    </figure>
  );
};

export default ParishImage;
