'use client';
/* eslint-disable @next/next/no-img-element -- static export with art-directed crops. */

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { img } from '@/lib/photos';

interface Slide {
  slug: string;
  src: string;
  alt: string;
  name: string;
  latin?: string | null;
}

function Arrow() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <path d="M3 12h18m-7-7 7 7-7 7" />
    </svg>
  );
}

export default function WildlifeCarousel({ slides }: { slides: Slide[] }) {
  const t = useTranslations('common.gallery');
  const [index, setIndex] = useState(0);
  const current = slides[index];
  const move = (step: number) => setIndex((i) => (i + step + slides.length) % slides.length);

  return (
    <>
      <div className="home-hero__photos">
        {slides.map(({ slug, src, alt }, i) => (
          <picture key={slug} data-subject={slug} data-active={index === i || undefined}>
            {slug === 'tiger-cub-resting' ? (
              <>
                <source media="(max-width: 700px), (max-aspect-ratio: 4/5)"
                  srcSet={`${img('/photos/hero/tiger-tall-720.webp')} 720w, ${img('/photos/hero/tiger-tall-1080.webp')} 1080w`}
                  sizes="100vw" />
                <img src={img('/photos/hero/tiger-wide-2400.webp')}
                  srcSet={`${img('/photos/hero/tiger-wide-1280.webp')} 1280w, ${img('/photos/hero/tiger-wide-2400.webp')} 2400w`}
                  sizes="125vw" alt={index === i ? alt : ''} fetchPriority="high" />
              </>
            ) : (
              <img src={src} alt={index === i ? alt : ''} fetchPriority={i === index ? 'high' : 'low'} decoding="async" />
            )}
          </picture>
        ))}
      </div>
      <div className="home-hero__rail wd-wrap">
        <div className="hero-controls">
          <button type="button" className="hero-prev" aria-label={t('previous')} onClick={() => move(-1)}><Arrow /></button>
          <button type="button" className="hero-next" aria-label={t('next')} onClick={() => move(1)}><Arrow /></button>
          <span className="hero-counter" aria-hidden="true">
            {String(index + 1).padStart(2, '0')}
            <span><i style={{ transform: `scaleX(${(index + 1) / slides.length})` }} /></span>
            <span>{String(slides.length).padStart(2, '0')}</span>
          </span>
        </div>
        <p className="hero-caption" aria-live="polite" aria-atomic="true">
          <svg width="30" height="30" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
            <path d="M3 11V5q0-2 2-2h6m10 0h6q2 0 2 2v6m0 10v6q0 2-2 2h-6m-10 0H5q-2 0-2-2v-6" />
            <circle cx="16" cy="16" r="5.5" />
            <circle cx="16" cy="16" r="1.5" fill="currentColor" stroke="none" />
          </svg>
          <span>{current.name}<i>{current.latin}</i></span>
        </p>
      </div>
    </>
  );
}
