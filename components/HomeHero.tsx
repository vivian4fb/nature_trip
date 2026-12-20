import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import type { Locale } from '@/i18n/locales';
import { img, photoOrThrow } from '@/lib/photos';
import { factsFor } from '@/lib/speciesFacts';
import WildlifeCarousel from './WildlifeCarousel';

const PHOTOS = ['tiger-cub-resting', 'white-throated-kingfisher', 'asian-elephant', 'indian-leopard'] as const;

export default function HomeHero({ locale }: { locale: Locale }) {
  const t = useTranslations('home.hero');
  const slides = PHOTOS.map((slug) => {
    const p = photoOrThrow(slug);
    const species = factsFor(slug, locale);
    return {
      slug, src: img(p.src), alt: t(`photos.${slug}`),
      name: species?.name ?? p.name, latin: species?.latin,
    };
  });

  return (
    <section className="home-hero" aria-labelledby="home-hero-title">
      <div className="home-hero__body wd-wrap">
        <p className="home-hero__label">
          <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
            <circle cx="12" cy="12" r="9" />
            <path d="M12 0v4m0 16v4M0 12h4m16 0h4" />
            <path d="m17 6-3.3 7.5L7 18l3.3-7.5Z" fill="currentColor" stroke="none" />
          </svg>
          {t('label')}
        </p>
        <h1 id="home-hero-title">
          {t.rich('title', { accent: (words) => <span>{words}</span> })}
        </h1>
        <p className="home-hero__intro">{t('lede')}</p>
        <div className="home-hero__actions">
          <Link href="/trips/#trips" className="btn btn-primary btn-lg">
            {t('tripsCta')}
            <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <path d="M2 12h19m-8-8 8 8-8 8" />
            </svg>
          </Link>
          <Link href="/trips/western-ghats-endemics/#itinerary" className="btn btn-glass btn-lg">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" aria-hidden="true">
              <path d="m2 5 7-3 6 3 7-3v17l-7 3-6-3-7 3ZM9 2v17m6-14v17" />
            </svg>
            {t('routeCta')}
          </Link>
        </div>
      </div>
      <WildlifeCarousel slides={slides} />
    </section>
  );
}
