import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";
import { BASE_PATH } from "./lib/deployment";

const nextConfig: NextConfig = {
  output: "export",
  basePath: BASE_PATH,
  trailingSlash: true,
  /* Dev server only: phones on the Wi-Fi open it by the PC's LAN IP, and Next 16 blocks its scripts for
     any origin not listed here, so the page never starts (dead menu, header stuck see-through). */
  allowedDevOrigins: ["192.168.*.*"],
  images: {
    unoptimized: true,
  },
};

export default createNextIntlPlugin("./i18n/request.ts")(nextConfig);
