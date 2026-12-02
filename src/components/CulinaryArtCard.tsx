import { useState } from 'react';
import { Utensils } from 'lucide-react';
import type { CulinaryArtMotif } from '../data/restaurantData';

interface DishVisualFrameProps {
  image?: string;
  alt: string;
  motif: CulinaryArtMotif;
  aspectClass?: string;
  className?: string;
}

function MotifEtching({ motif }: { motif: CulinaryArtMotif }) {
  switch (motif) {
    case 'oyster':
      return (
        <svg viewBox="0 0 120 90" className="w-28 h-24 text-[#D4AF37]/80" fill="none" stroke="currentColor" strokeWidth="1.2">
          <path d="M22 52c0-18 18-32 42-32 22 0 36 12 36 28 0 17-16 26-38 26-24 0-40-8-40-22z" />
          <path d="M32 50c8-12 22-18 38-18 12 0 20 6 20 14 0 10-12 16-28 16-14 0-24-4-30-12z" strokeOpacity="0.5" />
          <circle cx="62" cy="46" r="5" fill="#D4AF37" fillOpacity="0.35" />
          <path d="M26 52l-8 3M36 62l-5 6M50 66l-2 7" strokeOpacity="0.4" />
        </svg>
      );
    case 'burrata':
      return (
        <svg viewBox="0 0 120 90" className="w-28 h-24 text-[#D4AF37]/80" fill="none" stroke="currentColor" strokeWidth="1.2">
          <ellipse cx="60" cy="54" rx="38" ry="20" strokeOpacity="0.45" />
          <path d="M40 48c0-12 9-20 20-20s20 8 20 20c0 9-9 14-20 14s-20-5-20-14z" fill="#D4AF37" fillOpacity="0.1" />
          <path d="M54 28c2-4 10-4 12 0" />
          <path d="M34 52c6-4 10-2 14 2M74 52c6-4 10-2 14 2" strokeOpacity="0.6" />
        </svg>
      );
    case 'turbot':
      return (
        <svg viewBox="0 0 120 90" className="w-28 h-24 text-[#D4AF37]/80" fill="none" stroke="currentColor" strokeWidth="1.2">
          <ellipse cx="60" cy="46" rx="42" ry="24" strokeOpacity="0.35" />
          <path d="M30 46c14-14 34-14 54 0-20 14-40 14-54 0z" fill="#D4AF37" fillOpacity="0.1" />
          <path d="M84 46l12-8v16l-12-8z" />
          <path d="M44 42c6 3 12 3 18 0M48 50c6-2 12-2 16 0" strokeOpacity="0.55" />
        </svg>
      );
    case 'risotto':
      return (
        <svg viewBox="0 0 120 90" className="w-28 h-24 text-[#D4AF37]/80" fill="none" stroke="currentColor" strokeWidth="1.2">
          <circle cx="60" cy="46" r="30" strokeOpacity="0.35" />
          <circle cx="60" cy="46" r="20" fill="#D4AF37" fillOpacity="0.1" />
          <path d="M48 44c4-5 10-6 15-2 4 3 10 2 12-2" />
          <path d="M52 52c5 3 11 3 16-1" strokeOpacity="0.6" />
          <circle cx="60" cy="42" r="2.5" fill="#D4AF37" />
        </svg>
      );
    case 'millefeuille':
      return (
        <svg viewBox="0 0 120 90" className="w-28 h-24 text-[#D4AF37]/80" fill="none" stroke="currentColor" strokeWidth="1.2">
          <rect x="30" y="30" width="60" height="8" rx="1" fill="#D4AF37" fillOpacity="0.12" />
          <path d="M32 42c4-2 8 2 12 0s8 2 12 0 8 2 12 0 8 2 12 0 8 2 10 0" strokeOpacity="0.7" />
          <rect x="30" y="46" width="60" height="8" rx="1" fill="#D4AF37" fillOpacity="0.12" />
          <path d="M32 58c4-2 8 2 12 0s8 2 12 0 8 2 12 0 8 2 12 0 8 2 10 0" strokeOpacity="0.7" />
          <rect x="30" y="62" width="60" height="7" rx="1" />
        </svg>
      );
    case 'souffle':
      return (
        <svg viewBox="0 0 120 90" className="w-28 h-24 text-[#D4AF37]/80" fill="none" stroke="currentColor" strokeWidth="1.2">
          <path d="M36 42h48l-4 28H40l-4-28z" />
          <path d="M38 42c0-13 10-21 22-21s22 8 22 21" fill="#D4AF37" fillOpacity="0.14" />
          <path d="M44 48v16M54 48v16M66 48v16M76 48v16" strokeOpacity="0.4" />
          <path d="M26 72h68" strokeOpacity="0.5" />
        </svg>
      );
    case 'champagne':
      return (
        <svg viewBox="0 0 120 90" className="w-28 h-24 text-[#D4AF37]/80" fill="none" stroke="currentColor" strokeWidth="1.2">
          <path d="M44 18h14l-2 26c-.5 5-3 9-5 9s-4.5-4-5-9l-2-26z" fill="#D4AF37" fillOpacity="0.1" />
          <path d="M51 53v19M43 72h16" />
          <path d="M68 22h14l-2 24c-.5 5-3 9-5 9s-4.5-4-5-9l-2-24z" />
          <path d="M75 55v17M67 72h16" />
          <circle cx="51" cy="30" r="1.2" fill="#D4AF37" />
          <circle cx="75" cy="34" r="1.2" fill="#D4AF37" />
        </svg>
      );
    case 'espresso':
      return (
        <svg viewBox="0 0 120 90" className="w-28 h-24 text-[#D4AF37]/80" fill="none" stroke="currentColor" strokeWidth="1.2">
          <path d="M36 26h48L60 52 36 26z" fill="#D4AF37" fillOpacity="0.12" />
          <path d="M60 52v20M46 72h28" />
          <circle cx="55" cy="31" r="1.5" fill="#D4AF37" />
          <circle cx="60" cy="30" r="1.5" fill="#D4AF37" />
          <circle cx="65" cy="31" r="1.5" fill="#D4AF37" />
        </svg>
      );
    default:
      return <Utensils className="w-9 h-9 text-[#D4AF37]/70" strokeWidth={1.3} />;
  }
}

export function DishVisualFrame({
  image,
  alt,
  motif,
  aspectClass = 'aspect-[4/3]',
  className = '',
}: DishVisualFrameProps) {
  const [imgError, setImgError] = useState(false);

  if (image && !imgError) {
    return (
      <div className={`relative overflow-hidden bg-[#141414] ${aspectClass} ${className}`}>
        <img
          src={image}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/85 via-[#0A0A0A]/20 to-transparent"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative flex flex-col items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_50%_35%,rgba(212,175,55,0.12),rgba(18,18,18,0.96)_72%)] ${aspectClass} ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-3 border border-[#D4AF37]/20"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-5 border border-[#D4AF37]/10"
      />
      <MotifEtching motif={motif} />
      <span className="mt-2 font-serif text-xs tracking-[0.2em] uppercase text-[#D4AF37]/75">
        Chef’s Selection
      </span>
    </div>
  );
}
