import { useId } from 'react';

/* The brand mark: three leaves on a branch, a slender loris hanging below.
   Each leaf has a lit and a shaded face. The curved midrib forms the crease
   between them. Unique IDs keep the header and footer independent. */
export default function LeafMark({ className }: { className: string }) {
  const id = useId();
  const paint = (name: string) => `url(#${id}-${name})`;

  return (
    <svg className={className} viewBox="0 0 96 123" fill="none" aria-hidden="true">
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
        <linearGradient id={`${id}-s-fur`} gradientUnits="userSpaceOnUse" x1="0" y1="98" x2="0" y2="121">
          <stop stopColor="#fbfde9" />
          <stop offset=".45" stopColor="#e6f1c0" />
          <stop offset="1" stopColor="#86b650" />
        </linearGradient>
        <linearGradient id={`${id}-s-head`} gradientUnits="userSpaceOnUse" x1="70" y1="94" x2="80" y2="114">
          <stop stopColor="#a9cf6c" />
          <stop offset=".42" stopColor="#eef6cf" />
          <stop offset="1" stopColor="#fdfff0" />
        </linearGradient>
        <linearGradient id={`${id}-s-br`} gradientUnits="userSpaceOnUse" x1="0" y1="82" x2="0" y2="91">
          <stop stopColor="#c4ee5c" />
          <stop offset=".45" stopColor="#6fb836" />
          <stop offset="1" stopColor="#1f6b35" />
        </linearGradient>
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

      {/* Branch joining the leaves, with a slender loris hanging beneath it in profile. */}
      <path d="M32 110C38 106 42.6 102 41.6 98Q40.4 95 40 91" stroke="#071712" strokeWidth="4.9" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M32 110C38 106 42.6 102 41.6 98Q40.4 95 40 91" stroke="#8fbb55" strokeWidth="2.9" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M62 110C67 104 71.4 100 70.6 95Q70 92 70 89" stroke="#071712" strokeWidth="4.9" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M62 110C67 104 71.4 100 70.6 95Q70 92 70 89" stroke="#8fbb55" strokeWidth="2.9" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M3 73C10 82 27 86.2 48 86.2C69 86.2 86 82 93 73C88 86 70 91 48 91C26 91 8 86 3 73Z" fill={paint('s-br')} />
      <path d="M44.6 79.6Q44.6 85.4 38 87L58 87Q51.4 85.4 51.4 79.6Q50.4 84 48 84Q45.6 84 44.6 79.6Z" fill={paint('s-br')} />
      <path d="M38.2 91.4Q37 88.0 38.3 85.8M40 91.4Q39.1 87.6 40.3 85.3M41.7 91.4Q41.3 88.0 42.4 85.8" stroke="#071712" strokeWidth="2.7" strokeLinecap="round" />
      <path d="M38.2 91.4Q37 88.0 38.3 85.8M40 91.4Q39.1 87.6 40.3 85.3M41.7 91.4Q41.3 88.0 42.4 85.8" stroke="#8fbb55" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M37.7 90.6L42.3 90.6L41.6 93.2L38.4 93.2Z" fill="#8fbb55" />
      <path d="M68.2 89.8Q67 86.4 68.3 84.2M70 89.8Q69.1 86 70.3 83.7M71.7 89.8Q71.3 86.4 72.4 84.2" stroke="#071712" strokeWidth="2.7" strokeLinecap="round" />
      <path d="M68.2 89.8Q67 86.4 68.3 84.2M70 89.8Q69.1 86 70.3 83.7M71.7 89.8Q71.3 86.4 72.4 84.2" stroke="#8fbb55" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M67.7 89L72.3 89L71.6 91.6L68.4 91.6Z" fill="#8fbb55" />
      <path d="M24.6 107.4C28 103.4 34 105.2 41 106.4C49 107.6 55 105.4 61 103.4C66 102 72 104 72 109C71.6 114 66 117.6 59 119.4C49 121.8 35 121.6 28 118C22.4 115 21.6 110.8 24.6 107.4Z" fill="#071712" stroke="#071712" strokeWidth="2.2" />
      <path d="M35 106.6C29.6 106 24.4 103.4 23.6 100.2C23 97.4 24.2 94.6 24.4 89L21.4 89C20.8 93.6 18.4 96.6 18.6 100.6C18.8 105 20.6 108.6 22.9 112L30 113ZM67 103.4C62 104.4 58 102.8 57.4 99.8C57 97 58 94.6 57.6 91L54.6 91C54.4 94.6 52.4 96.6 52.8 100.4C53.4 105.6 56 109.6 62 112Z" fill="#071712" stroke="#071712" strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M24.6 107.4C28 103.4 34 105.2 41 106.4C49 107.6 55 105.4 61 103.4C66 102 72 104 72 109C71.6 114 66 117.6 59 119.4C49 121.8 35 121.6 28 118C22.4 115 21.6 110.8 24.6 107.4Z" fill={paint('s-fur')} />
      <path d="M35 106.6C29.6 106 24.4 103.4 23.6 100.2C23 97.4 24.2 94.6 24.4 89L21.4 89C20.8 93.6 18.4 96.6 18.6 100.6C18.8 105 20.6 108.6 22.9 112L30 113Z" fill={paint('s-fur')} />
      <path d="M67 103.4C62 104.4 58 102.8 57.4 99.8C57 97 58 94.6 57.6 91L54.6 91C54.4 94.6 52.4 96.6 52.8 100.4C53.4 105.6 56 109.6 62 112Z" fill={paint('s-fur')} />
      <path d="M27 113.4C31 114.6 35.4 112.6 36.4 108.6" stroke="#8fbb55" strokeWidth="1" strokeLinecap="round" />
      <path d="M61.4 112.6C58.4 112 56 110.2 54.8 108" stroke="#8fbb55" strokeWidth="1" strokeLinecap="round" />
      <path d="M21.0 88.4Q19.8 85.0 21.1 82.8M22.8 88.4Q21.9 84.6 23.1 82.3M24.5 88.4Q24.1 85.0 25.2 82.8" stroke="#071712" strokeWidth="2.7" strokeLinecap="round" />
      <path d="M21.0 88.4Q19.8 85.0 21.1 82.8M22.8 88.4Q21.9 84.6 23.1 82.3M24.5 88.4Q24.1 85.0 25.2 82.8" stroke="#fbfde9" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M20.5 87.6L25.1 87.6L24.4 90.2L21.2 90.2Z" fill="#fbfde9" />
      <path d="M54.3 91.4Q53.1 88.0 54.4 85.8M56.1 91.4Q55.2 87.6 56.4 85.3M57.8 91.4Q57.4 88.0 58.5 85.8" stroke="#071712" strokeWidth="2.7" strokeLinecap="round" />
      <path d="M54.3 91.4Q53.1 88.0 54.4 85.8M56.1 91.4Q55.2 87.6 56.4 85.3M57.8 91.4Q57.4 88.0 58.5 85.8" stroke="#fbfde9" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M53.8 90.6L58.4 90.6L57.7 93.2L54.5 93.2Z" fill="#fbfde9" />
      <path d="M65.4 106C64.6 98.4 70.4 93.6 77.4 93.8C83.6 94 87.6 98 88.8 102C89.8 104.6 92.6 105.8 92.8 107.8C93 109.8 90.8 110.8 88.4 111.4C85.4 113.8 82.4 116.2 77.6 116.2C70.8 116.2 66 112 65.4 106Z" fill="#071712" stroke="#071712" strokeWidth="2.2" />
      <path d="M65.4 106C64.6 98.4 70.4 93.6 77.4 93.8C83.6 94 87.6 98 88.8 102C89.8 104.6 92.6 105.8 92.8 107.8C93 109.8 90.8 110.8 88.4 111.4C85.4 113.8 82.4 116.2 77.6 116.2C70.8 116.2 66 112 65.4 106Z" fill={paint('s-head')} />
      <path d="M73.6 101.6C69 103 64.6 100.4 64.4 96.4C64.4 92.6 68.4 90.8 71.6 92.8C74.4 94.6 75.2 98.4 73.6 101.6Z" fill="#e2efb6" stroke="#071712" strokeWidth=".9" />
      <path d="M72.2 99.6C69.2 100.2 66.8 98.6 66.8 96.4C67 94.2 69.2 93.6 71 95C72.4 96.2 72.8 98 72.2 99.6Z" fill="#69a83f" />
      <path d="M76.2 101.6C76.8 97.4 81.6 95.6 85 98.2C88 100.6 88.2 106 85.4 108.4C81.4 110.8 75.4 107.4 76.2 101.6Z" fill="#2f7434" />
      <circle cx="81.8" cy="103.2" r="4.7" fill="#f3cf4a" />
      <circle cx="82.2" cy="103.3" r="3.5" fill="#071712" />
      <circle cx="83.5" cy="101.7" r="1.25" fill="#fff" />
      <circle cx="81" cy="105" r=".55" fill="#fff" opacity=".8" />
      <path d="M91 106.2Q93.6 106.4 93.2 108.6Q91.4 109 90.4 107.6Z" fill="#153d21" />
      <path d="M89.6 110.2Q87.8 111.6 85.8 111.2" stroke="#2f7434" strokeWidth=".8" strokeLinecap="round" />
    </svg>
  );
}
