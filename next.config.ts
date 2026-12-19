import { withPayload } from "@payloadcms/next/withPayload";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  // react-pdf has its own reconciler: load it from node_modules instead of bundling it (invoice PDFs)
  serverExternalPackages: ["@react-pdf/renderer"],
  // the invoice PDF reads the logo from disk at runtime
  outputFileTracingIncludes: { "/api/[...slug]": ["./public/images/logo-letterhead.png"] },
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
