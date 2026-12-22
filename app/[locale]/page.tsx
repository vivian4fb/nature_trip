/* eslint-disable @next/next/no-img-element -- static export with images.unoptimized: plain <img> with img() adds the basePath, as across the site. */
import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import ClientMessages from '@/i18n/ClientMessages';
import type { Locale } from '@/i18n/locales';
import { alternates, NO_SHARE_TEXT, siteOpenGraph } from '@/i18n/metadata';
import { Link } from '@/i18n/navigation';
import type { Messages } from '@/messages';
import { getContent } from '@/lib/content';
import type { Trip } from '@/lib/data';
import { creditText, img, photoOrThrow } from '@/lib/photos';
import { blurStyle, blurUrl } from '@/lib/placeholders';
import { factsFor } from '@/lib/speciesFacts';
import { waLink } from '@/lib/site';
import './home.css';
import HomeHero from '@/components/HomeHero';
import SpeciesIndex, { type IndexSpecies, type SpeciesGroup } from '@/components/SpeciesIndex';
import { WhatsAppIcon } from '@/components/FloatingCTA';
import GuestReviews from '@/components/GuestReviews';
import SeasonLegend from '@/components/SeasonLegend';

/* Home: enough to spark curiosity; the detail lives one click deeper.
   Hero → numbers → trips → species index → naturalists → guest reviews → seasons → contact. */

type HomeMessages = Messages['home'];

/* "Endemic" only where the species lives nowhere outside the Western Ghats. Names and "where"
   (which repeats only what the itineraries in lib/data.ts name) are in messages home.species.items. */
const INDEX: { slug: keyof HomeMessages['species']['items']; latin: string; group: SpeciesGroup; endemic: boolean }[] = [
  { slug: 'nilgiri-tahr', latin: 'Nilgiritragus hylocrius', group: 'mammals', endemic: true },
  { slug: 'malabar-trogon', latin: 'Harpactes fasciatus', group: 'birds', endemic: false },
  { slug: 'malabar-pit-viper', latin: 'Craspedocephalus malabaricus', group: 'reptilesFrogs', endemic: true },
  { slug: 'nilgiri-flycatcher', latin: 'Eumyias albicaudatus', group: 'birds', endemic: true },
  { slug: 'indian-giant-squirrel', latin: 'Ratufa indica', group: 'mammals', endemic: false },
  { slug: 'large-scaled-pit-viper', latin: 'Craspedocephalus macrolepis', group: 'reptilesFrogs', endemic: true },
  { slug: 'malabar-parakeet', latin: 'Psittacula columboides', group: 'birds', endemic: true },
  { slug: 'golden-backed-frog', latin: 'Indosylvirana sp.', group: 'reptilesFrogs', endemic: false },
];

/* Owner's figures. "25+ years": Dr. A. Relton's 30+ years (lib/data.ts experts). "500+ species":
   awaiting the source (CLIENT_QUESTIONS.md). "10–12": every trip's groupSize. */
const STATS: [string, 'years' | 'species' | 'groupSize'][] = [
  ['25+', 'years'],
  ['500+', 'species'],
  ['10–12', 'groupSize'],
];

/* Photos from the team's own past field courses (camera originals in ../Past photos, resized by
   scripts/build-images.mjs at high quality). The first leads the mosaic. Text: home.field.photos. */
const FIELD: { name: keyof HomeMessages['field']['photos']; widths: number[] }[] = [
  { name: 'roadside-birding', widths: [800, 1400, 2400] },
  { name: 'forest-notes', widths: [700, 1200] },
  { name: 'mangrove-boat', widths: [700, 1200] },
  { name: 'lake-birding', widths: [700, 1200] },
  { name: 'shared-lunch', widths: [700, 1200] },
];
const fieldSrc = (name: string, w: number) => `/photos/field/${name}-${w}.webp`;

const TRIP_ORDER: (keyof HomeMessages['seasons']['shortTitles'])[] = [
  'western-ghats-endemics',
  'monsoon-rainforest-nights',
  'central-india-big-cats',
  'himalaya-birds-mountain-wildlife',
];

const TRIP_PHOTOS: Record<(typeof TRIP_ORDER)[number], string> = {
  'western-ghats-endemics': 'grassland-shola-mosaic',
  'monsoon-rainforest-nights': 'bronze-frog',
  'central-india-big-cats': 'tigress-with-cubs',
  'himalaya-birds-mountain-wildlife': 'himalayan-whistling-thrush',
};

/* Title and description come from the layout (common.meta). */
export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'common.meta' });
  return {
    alternates: alternates(locale, '/'),
    openGraph: { ...(await siteOpenGraph(locale)), title: t('siteName'), description: NO_SHARE_TEXT, url: `${locale}/` },
  };
}

export default async function Home({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'home' });
  const { trips, experts, reviews } = getContent(locale);
  const trip = (id: string): Trip => {
    const tr = trips.find((x) => x.id === id);
    if (!tr) throw new Error(`app/page.tsx: trip "${id}" not found in lib/data.ts`);
    return tr;
  };
  const months = t.raw('seasons.months') as string[];
  const monthInitials = t.raw('seasons.monthInitials') as string[];
  const index: IndexSpecies[] = INDEX.map((s) => {
    const p = photoOrThrow(s.slug);
    return {
      ...s,
      name: t(`species.items.${s.slug}.name`),
      where: t(`species.items.${s.slug}.where`),
      src: p.src,
      thumb: p.thumb,
      w: p.w,
      h: p.h,
      blur: blurUrl(p.src),
      facts: factsFor(s.slug, locale),
      credit: creditText(p),
    };
  });

  return (
    <>
      <HomeHero locale={locale} />

      <section className="field-stats" aria-label={t('stats.label')}>
        <dl className="wd-wrap">
          {STATS.map(([figure, key]) => (
            <div key={key}>
              <dt>
                <svg width="40" height="40" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  {key === 'years' && (
                    <>
                      <circle cx="8" cy="22" r="6" /><circle cx="24" cy="22" r="6" />
                      <path d="M2.4 20 6 8h7l1 14m4 0 1-14h7l3.6 12M8 8V5h4v3m8 0V5h4v3M14 14h4m-4 5h4" />
                    </>
                  )}
                  {key === 'species' && (
                    <path d="M5 24C4 14 11 5 27 3c1 16-6 25-19 23M3 29 22 10M11 21v-6m5 1 6-1m-11 6 7-1" />
                  )}
                  {key === 'groupSize' && (
                    <>
                      <circle cx="16" cy="10" r="4.5" />
                      <path d="M8 27v-2a8 8 0 0 1 16 0v2M7 8a4 4 0 1 0 0 8m18-8a4 4 0 1 1 0 8M2 25a6 6 0 0 1 5-6m23 6a6 6 0 0 0-5-6" />
                    </>
                  )}
                </svg>
                {t(`stats.${key}.label`)}
              </dt>
              <dd>{figure}</dd>
              <dd className="sr-only">{t(`stats.${key}.note`)}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="wd-section" id="trips">
        <div className="wd-wrap">
          <div className="flex flex-wrap gap-5 items-end justify-between mb-8">
            <div>
              <h2 className="h-section">{t('trips.title')}</h2>
              <p className="lede mt-3">{t('trips.lede')}</p>
            </div>
            <Link href="/trips/" className="link-arrow">{t('trips.all')}</Link>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            {TRIP_ORDER.map((id) => {
              const tr = trip(id);
              const photo = photoOrThrow(TRIP_PHOTOS[id]);
              return (
                <Link key={id} href={`/trips/${id}/`} className="expedition">
                  <img
                    src={img(photo.src)}
                    srcSet={`${img(photo.thumb)} 480w, ${img(photo.src)} ${photo.w}w`}
                    sizes="(min-width: 768px) 45vw, 100vw"
                    loading="lazy" decoding="async" alt=""
                    style={blurStyle(photo.src)}
                  />
                  <span className="expedition__arrow" aria-hidden="true">
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6">
                      <path d="M4 16 16 4M4 4h12v12" />
                    </svg>
                  </span>
                  <span className="expedition__facts">
                    {t('trips.days', { count: tr.durationDays })} · {t(`trips.difficulty.${tr.difficulty}`)}
                  </span>
                  <span className="expedition__title">{tr.title}</span>
                  <span className="text-white/90">{tr.season}</span>
                </Link>
              );
            })}
          </div>
          <div className="flex flex-wrap items-center justify-between gap-4 mt-6">
            <p className="text-wd-muted">{t('trips.nextDepartures')} · {t('trips.comingSoon')}</p>
            <Link href="/trips/western-ghats-endemics/#itinerary" className="link-arrow">{t('journeyCta')}</Link>
          </div>
        </div>
      </section>

      {/* Species index */}
      <section className="wd-section border-t border-[var(--wd-line)]" id="species">
        <div className="wd-wrap">
          <div className="mb-8 max-w-2xl">
            <h2 className="h-section">{t('species.title')}</h2>
            <p className="lede mt-3">{t('species.lede')}</p>
          </div>
          <ClientMessages namespaces={['home']}>
            <SpeciesIndex species={index} groups={['birds', 'mammals', 'reptilesFrogs']} />
          </ClientMessages>
          <p className="mt-10">
            <Link href="/species/" className="link-arrow">{t('species.all')}</Link>
          </p>
        </div>
      </section>

      {/* Naturalists, high on the page: they are the product */}
      <section className="wd-section bg-wd-deep">
        <div className="wd-wrap">
          <div className="mb-10 max-w-2xl">
            <h2 className="h-section">{t('guides.title')}</h2>
            <p className="lede mt-3">{t('guides.lede')}</p>
          </div>
          <ul className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10">
            {experts.map((e) => (
              <li key={e.id}>
                {e.imageUrl && (
                  <img
                    src={img(e.imageUrl.replace('/experts/', '/experts/thumb/'))}
                    srcSet={`${img(e.imageUrl.replace('/experts/', '/experts/thumb/'))} 240w, ${img(e.imageUrl)} 600w`}
                    sizes="112px"
                    alt=""
                    loading="lazy"
                    decoding="async"
                    style={blurStyle(e.imageUrl)}
                    className="h-28 w-28 rounded-full object-cover"
                  />
                )}
                <p className="mt-4 font-display text-lg font-semibold text-wd-ink">{e.name}</p>
                <p className="mt-1 text-sm leading-relaxed text-wd-muted">{e.specialization}</p>
              </li>
            ))}
          </ul>
          <p className="mt-10">
            <Link href="/experts/" className="link-arrow">{t('guides.cta')}</Link>
          </p>
        </div>
      </section>

      {/* Past field courses: proof, in their own photos, that the naturalists have done this for years */}
      <section className="wd-section" aria-labelledby="field-title">
        <div className="wd-wrap">
          <div className="wd-head">
            <h2 id="field-title" className="h-section">{t('field.title')}</h2>
            <p>{t('field.lede')}</p>
          </div>
          <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {FIELD.map((f, i) => {
              const largest = fieldSrc(f.name, f.widths[f.widths.length - 1]);
              return (
                <li key={f.name} className={i === 0 ? 'col-span-2 lg:row-span-2' : undefined}>
                  <figure
                    className={`relative m-0 h-full overflow-hidden rounded-xl bg-wd-deep aspect-[4/3] ${i === 0 ? 'lg:aspect-auto' : ''}`}
                    style={blurStyle(largest)}
                  >
                    <img
                      src={img(largest)}
                      srcSet={f.widths.map((w) => `${img(fieldSrc(f.name, w))} ${w}w`).join(', ')}
                      sizes={i === 0 ? '(min-width: 1024px) 50vw, 100vw' : '(min-width: 1024px) 25vw, 50vw'}
                      alt={t(`field.photos.${f.name}.alt`)}
                      loading="lazy"
                      decoding="async"
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                    <figcaption className="photo-scrim">
                      <span className="photo-label">{t(`field.photos.${f.name}.caption`)}</span>
                    </figcaption>
                  </figure>
                </li>
              );
            })}
          </ul>
          <p className="mt-8">
            <Link href="/schools/#academic" className="link-arrow">{t('field.link')}</Link>
          </p>
        </div>
      </section>

      <GuestReviews reviews={reviews} />

      {/* When to go */}
      <section className="wd-section !pt-0">
        <div className="wd-wrap">
          <div className="mb-8 max-w-2xl">
            <h2 className="h-section">{t('seasons.title')}</h2>
            <p className="lede mt-3">{t('seasons.lede')}</p>
          </div>
          <table className="w-full table-fixed text-sm">
            <caption className="sr-only">{t('seasons.caption')}</caption>
            <thead>
              <tr>
                <th scope="col" className="w-[38%] sm:w-[26%] text-left font-normal text-wd-faint pb-2"><span className="sr-only">{t('seasons.trip')}</span></th>
                {monthInitials.map((m, i) => (
                  <th key={i} scope="col" className="pb-2 font-normal text-wd-faint">
                    <abbr title={months[i]} className="no-underline">{m}</abbr>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {TRIP_ORDER.map((id) => {
                const tr = trip(id);
                return (
                  <tr key={id}>
                    <th scope="row" className="py-1.5 pr-3 text-left font-medium text-wd-ink">
                      <Link href={`/trips/${id}/`} className="hover:text-wd-lime">{t(`seasons.shortTitles.${id}`)}</Link>
                    </th>
                    {months.map((name, i) => {
                      const on = tr.seasonMonths.includes(i + 1);
                      return (
                        <td key={name} className="p-[2px]">
                          <span className={`block h-7 rounded ${on ? 'bg-wd-emerald' : 'bg-wd-canopy'}`}>
                            <span className="sr-only">{on ? t('seasons.runs', { month: name }) : t('seasons.noDepartures', { month: name })}</span>
                          </span>
                        </td>
                      );
                    })}
                  </tr>
                );
              })}
            </tbody>
          </table>
          <div className="mt-6 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <SeasonLegend />
            <Link href="/when-to-visit/" className="link-arrow shrink-0">{t('seasons.cta')}</Link>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="wd-section home-contact">
        <div className="wd-wrap wd-wrap--narrow text-center">
          <h2 className="h-section">{t('contact.title')}</h2>
          <p className="lede mt-4 max-w-xl mx-auto">{t('contact.lede')}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/contact/" className="btn btn-primary btn-lg">{t('contact.plan')}</Link>
            <a href={waLink(t('contact.whatsappMessage'))} target="_blank" rel="noopener noreferrer" className="btn btn-ghost btn-lg">
              <WhatsAppIcon /> {t('contact.whatsapp')}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
