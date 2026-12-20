import { useId } from 'react';

/* Each leaf has a lit and a shaded face. The curved midrib forms the crease
   between them. Unique IDs keep the header and footer independent. */
export default function LeafMark({ className }: { className: string }) {
  const id = useId();
  const paint = (name: string) => `url(#${id}-${name})`;

  return (
    <svg className={className} viewBox="0 0 96 84" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-light`} x1="0" y1="0" x2=".72" y2="1">
          <stop stopColor="#ffed83" />
          <stop offset=".24" stopColor="#d8fa69" />
          <stop offset=".55" stopColor="#9be643" />
          <stop offset=".8" stopColor="#69c739" />
          <stop offset="1" stopColor="#268b45" />
        </linearGradient>
        <linearGradient id={`${id}-shade`} x1="0" y1="0" x2=".6" y2="1">
          <stop stopColor="#d6ed50" />
          <stop offset=".32" stopColor="#92d634" />
          <stop offset=".68" stopColor="#43a833" />
          <stop offset="1" stopColor="#0b5732" />
        </linearGradient>
        <linearGradient id={`${id}-crown`} x1="0" y1=".54" x2="1" y2=".74">
          <stop stopColor="#80c636" />
          <stop offset=".24" stopColor="#e2fe7d" />
          <stop offset=".48" stopColor="#98d52e" />
          <stop offset="1" stopColor="#2b953c" />
        </linearGradient>
        <radialGradient id={`${id}-sheen`} cx=".52" cy=".32" r=".55">
          <stop stopColor="#ffffc1" stopOpacity=".64" />
          <stop offset="1" stopColor="#cbf94f" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}-fold`} gradientUnits="userSpaceOnUse" x1="8" y1="57" x2="39" y2="38">
          <stop stopColor="#dfff71" stopOpacity=".5" />
          <stop offset=".5" stopColor="#154f23" stopOpacity=".4" />
          <stop offset=".62" stopColor="#103d17" stopOpacity=".53" />
          <stop offset=".7" stopColor="#ffffb0" stopOpacity=".3" />
          <stop offset=".85" stopColor="#ffffb0" stopOpacity="0" />
          <stop offset="1" stopColor="#2d8623" stopOpacity=".24" />
        </linearGradient>
        <path id={`${id}-veins`} d="
          M13 29Q12 25 12 20Q13 24 14.5 30Z
          M18 33Q13 32 7 28Q12 33 19 35Z
          M20 40Q19 33 21 26Q21 34 22.5 41Z
          M25 45Q17 43 9 38Q16 45 26 47.5Z
          M28 53Q27 43 30 35Q29 44 30.5 54Z
          M33 58Q22 55 13 48Q21 57 35 61Z
          M36.5 65Q35 55 38.5 47Q37 56 38.7 68Z
          M40 71Q29 67 22 60Q29 69 41 73Z"
        />
        <g id={`${id}-blade`}>
          <path d="M2 13C32 19 47 42 45 81 18 73 4 50 2 13Z" fill={paint('light')} />
          <path d="M2 13C32 19 47 42 45 81 18 73 4 50 2 13Z" fill={paint('sheen')} />
          <path d="M2 13Q28 47 45 81C18 73 4 50 2 13Z" fill={paint('shade')} />
          <path d="M2 13C32 19 47 42 45 81 18 73 4 50 2 13Z" fill={paint('fold')} />
          <path d="M2 13C32 19 47 42 45 81Q46 28 2 13Z" fill="#fffeb2" opacity=".75" />
          <path d="M5 17Q33 48 45 81Q28 47 5 17Z" fill="#efff91" opacity=".9" />
          <use href={`#${id}-veins`} transform="translate(0 1.65)" fill="#f4ffac" opacity=".65" />
          <use href={`#${id}-veins`} fill="#0a4325" opacity=".8" />
          <path d="M4 16Q30 47 45 81Q25 47 4 16Z" fill="#153d21" />
        </g>
      </defs>

      <path d="M48 1Q37 13 34 27Q44 37 48 53Q52 37 62 27Q59 13 48 1Z" fill={paint('crown')} />
      <path d="M48 1Q59 13 62 27Q52 37 48 53Z" fill={paint('shade')} />
      <path d="M48 1Q37 13 34 27Q44 37 48 53Q52 37 62 27Q59 13 48 1Z" fill={paint('sheen')} />
      <path d="M48 4Q41.5 25 48 53Z" fill="#f9ffad" opacity=".66" />
      <path d="M48 4Q45.5 25 48 53Q50.5 25 48 4Z" fill="#285723" />
      <path d="M48 23Q43 19 41 15Q45 19 48 20Q51 19 55 15Q53 19 48 23Z
               M48 35Q41 30 38 24Q43 29 48 32Q53 29 58 24Q55 30 48 35Z" fill="#204e20" opacity=".8" />
      <use href={`#${id}-blade`} />
      <use href={`#${id}-blade`} transform="translate(96 0) scale(-1 1)" />
    </svg>
  );
}
