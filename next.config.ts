import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  i18n: {
    locales: ["it", "en", "es", "fr"],
    defaultLocale: "it",
  },
};

export default nextConfig;
