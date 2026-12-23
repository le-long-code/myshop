'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Film, Image as ImageIcon, LayoutGrid, Music } from 'lucide-react';
import type { Locale, Product } from '@/lib/domain/types';

function CategoryIcon({ category, className }: { category: Product['category']; className?: string }) {
  switch (category) {
    case 'video':
      return <Film className={className} aria-hidden="true" />;
    case 'photo':
      return <ImageIcon className={className} aria-hidden="true" />;
    case 'audio':
      return <Music className={className} aria-hidden="true" />;
    case 'templates':
      return <LayoutGrid className={className} aria-hidden="true" />;
  }
}

export function ProductArtwork({
  product,
  locale,
  className = '',
  priority = false,
  compact = false,
}: {
  product: Product;
  locale: Locale;
  className?: string;
  priority?: boolean;
  compact?: boolean;
}) {
  const [imgFailed, setImgFailed] = useState(false);
  const copy = product.i18n[locale];
  const { artwork } = product;

  const showPhoto = artwork.variant === 'photo' && artwork.imageSrc && !imgFailed;

  if (showPhoto) {
    return (
      <div
        className={`relative overflow-hidden bg-slate-100 ${className}`}
        style={{
          backgroundImage: `linear-gradient(135deg, ${artwork.gradientFrom}, ${artwork.gradientVia}, ${artwork.gradientTo})`,
        }}
      >
        <Image
          src={artwork.imageSrc!}
          alt={copy.imageAlt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          referrerPolicy="no-referrer"
          priority={priority}
          onError={() => setImgFailed(true)}
          className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  if (compact) {
    return (
      <div
        className={`relative flex items-center justify-center overflow-hidden text-white ${className}`}
        style={{
          backgroundImage: `linear-gradient(135deg, ${artwork.gradientFrom} 0%, ${artwork.gradientVia} 52%, ${artwork.gradientTo} 100%)`,
        }}
        role="img"
        aria-label={copy.imageAlt}
      >
        <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-white/20 backdrop-blur-sm">
          <CategoryIcon category={product.category} className="h-4 w-4 text-white" />
        </span>
      </div>
    );
  }

  return (
    <div
      className={`relative flex flex-col justify-between overflow-hidden p-6 text-white ${className}`}
      style={{
        backgroundImage: `linear-gradient(135deg, ${artwork.gradientFrom} 0%, ${artwork.gradientVia} 52%, ${artwork.gradientTo} 100%)`,
      }}
      role="img"
      aria-label={copy.imageAlt}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full bg-white/15 blur-xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-12 -left-10 h-44 w-44 rounded-full bg-slate-950/20 blur-xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/55 via-slate-950/15 to-transparent"
      />

      <div className="relative z-10 flex items-center justify-between">
        <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/20 backdrop-blur-sm">
          <CategoryIcon category={product.category} className="h-5 w-5 text-white" />
        </span>
        <span className="font-mono text-xs font-medium tracking-wide text-white/90">
          {artwork.accentLabel}
        </span>
      </div>

      <div className="relative z-10 mt-8">
        <p className="text-xs font-medium text-white/90">{copy.inclusiveEventTag}</p>
        <p className="mt-1 font-display text-2xl font-bold leading-tight tracking-tight text-white">
          {copy.title}
        </p>
        <p className="mt-2 font-mono text-xs text-white/85">
          {product.itemCount} {locale === 'fr' ? 'fichiers' : 'files'} · {product.formats[0]}
        </p>
      </div>
    </div>
  );
}
