/* The static export, public assets and canonical URLs share a single build-time
   address. For the separate Pages site set NEXT_PUBLIC_SITE_URL to
   https://vivian4fb.github.io/wildora-preview/ before running npm run build. */
const deployment = new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://vivian4fb.github.io/nature_trip/');

export const BASE_PATH = deployment.pathname.replace(/\/+$/, '');
export const SITE_URL = `${deployment.origin}${BASE_PATH}/`;
