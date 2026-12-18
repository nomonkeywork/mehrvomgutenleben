import { withPayload } from "@payloadcms/next/withPayload";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  // Payload's own login lives at /admin/login; the site has a branded one at /login.
  async redirects() {
    return [{ source: "/admin/login", destination: "/login", permanent: false }];
  },
};

export default withPayload(nextConfig, { devBundleServerPackages: false });
