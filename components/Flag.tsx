import type { ReactNode } from 'react';
import type { Locale } from '@/i18n/locales';

/* Small flags beside the language names. Drawn as SVG because Windows has no flag emoji (it shows
   the letters "FR"). Decorative: the language name always stands next to them. Arms are simplified
   to what reads at 20 px. English uses the UK flag (en-GB), Portuguese the flag of Portugal (pt-PT). */
const FLAGS: Record<Locale, ReactNode> = {
  en: (
    <>
      <path fill="#012169" d="M0 0h30v20H0z" />
      <path stroke="#fff" strokeWidth="4" d="m0 0 30 20M30 0 0 20" />
      <path stroke="#c8102e" strokeWidth="1.6" d="m0 0 30 20M30 0 0 20" />
      <path stroke="#fff" strokeWidth="6.6" d="M15 0v20M0 10h30" />
      <path stroke="#c8102e" strokeWidth="4" d="M15 0v20M0 10h30" />
    </>
  ),
  fr: (
    <>
      <path fill="#fff" d="M0 0h30v20H0z" />
      <path fill="#000091" d="M0 0h10v20H0z" />
      <path fill="#e1000f" d="M20 0h10v20H20z" />
    </>
  ),
  de: (
    <>
      <path fill="#000" d="M0 0h30v6.67H0z" />
      <path fill="#d00" d="M0 6.67h30v6.67H0z" />
      <path fill="#ffce00" d="M0 13.33h30V20H0z" />
    </>
  ),
  es: (
    <>
      <path fill="#aa151b" d="M0 0h30v20H0z" />
      <path fill="#f1bf00" d="M0 5h30v10H0z" />
      <path fill="#aa151b" d="M6.8 7.6h4.4v3.5a2.2 2.2 0 0 1-4.4 0z" />
      <path fill="#f1bf00" d="M7.6 8.4H9v1.8H7.6z" />
      <path fill="#fff" d="M9 8.4h1.4v1.8H9z" />
      <path stroke="#ad1519" strokeWidth=".7" d="M5.9 7.8v5.4M12.1 7.8v5.4M7.2 6.8h3.6" />
    </>
  ),
  pt: (
    <>
      <path fill="#da291c" d="M0 0h30v20H0z" />
      <path fill="#046a38" d="M0 0h12v20H0z" />
      <circle cx="12" cy="10" r="4.3" fill="none" stroke="#ffe900" strokeWidth="1.3" />
      <path fill="#fff" stroke="#da291c" strokeWidth=".9" d="M9.8 7.6h4.4v2.8a2.2 2.2 0 0 1-4.4 0z" />
      <path fill="#002d73" d="M11.5 8.5h1v2.6h-1z" />
    </>
  ),
  pl: (
    <>
      <path fill="#fff" d="M0 0h30v10H0z" />
      <path fill="#dc143c" d="M0 10h30v10H0z" />
    </>
  ),
};

export default function Flag({ locale }: { locale: Locale }) {
  return (
    <svg className="flag" width="21" height="14" viewBox="0 0 30 20" fill="none" aria-hidden="true">
      {FLAGS[locale]}
    </svg>
  );
}
