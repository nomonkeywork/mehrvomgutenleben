import path from "path";
import { fileURLToPath } from "url";
import { postgresAdapter } from "@payloadcms/db-postgres";
import { attachDatabasePool } from "@vercel/functions";
import type { Pool } from "pg";
import { resendAdapter } from "@payloadcms/email-resend";
import { vercelBlobStorage } from "@payloadcms/storage-vercel-blob";
import { buildConfig } from "payload";
import { de } from "payload/i18n/de";
import sharp from "sharp";
import { Bookings } from "./cms/collections/Bookings";
import { Media } from "./cms/collections/Media";
import { SocialPosts } from "./cms/collections/SocialPosts";
import { Users } from "./cms/collections/Users";
import { VoiceNotes } from "./cms/collections/VoiceNotes";
import { globals } from "./cms/globals";
import { Instagram } from "./cms/instagram";
import { MailSettings } from "./cms/mail";
import { InvoiceSettings, Invoices } from "./cms/invoices";
import { dashboard } from "./cms/admin/dashboard";
import { seedAdmin } from "./cms/seedAdmin";

const dirname = path.dirname(fileURLToPath(import.meta.url));
// Never sign login tokens with an empty secret. Without a database the site renders its built-in content and Payload never starts.
if (process.env.DATABASE_URL && !process.env.PAYLOAD_SECRET) throw new Error("PAYLOAD_SECRET is not set");
const https = (host?: string) => (host ? `https://${host}` : undefined);
// Cookie logins are only accepted from these origins (CSRF); the API answers only them (CORS).
const origins = [
  process.env.NEXT_PUBLIC_SERVER_URL,
  https(process.env.VERCEL_PROJECT_PRODUCTION_URL),
  https(process.env.VERCEL_BRANCH_URL),
  https(process.env.VERCEL_URL),
  process.env.NODE_ENV === "production" ? undefined : "http://localhost:3000",
].filter((o): o is string => Boolean(o));

// Password-reset mails go out via Resend, from the booking sender's address (its domain is verified there).
const fromAddress = process.env.BOOKING_FROM_EMAIL?.match(/<([^>]+)>/)?.[1] ?? process.env.BOOKING_FROM_EMAIL;

export default buildConfig({
  admin: {
    user: Users.slug,
    meta: { titleSuffix: " – Mehr vom guten Leben" },
    // corporate design (app/(payload)/custom.css) is light only, like the website
    theme: "light",
    components: {
      graphics: { Icon: "/cms/admin/brand#Icon", Logo: "/cms/admin/brand#Logo" },
      beforeNavLinks: ["/cms/admin/brand#NavBrand"],
      // open requests and next appointments above the page lists
      beforeDashboard: ["/cms/admin/start#StartOverview"],
    },
    importMap: { baseDir: path.resolve(dirname) },
    // one draggable card per page plus headings (cms/admin/dashboard.ts), instead of Payload's fixed card grid
    dashboard,
    livePreview: {
      breakpoints: [
        { name: "mobile", label: "Smartphone", width: 390, height: 844 },
        { name: "tablet", label: "Tablet", width: 820, height: 1180 },
        { name: "desktop", label: "Desktop", width: 1440, height: 900 },
      ],
    },
  },
  i18n: { supportedLanguages: { de }, fallbackLanguage: "de" },
  collections: [Bookings, Invoices, SocialPosts, VoiceNotes, Media, Users],
  globals: [...globals, MailSettings, InvoiceSettings, Instagram],
  secret: process.env.PAYLOAD_SECRET || "",
  typescript: { autoGenerate: false },
  db: postgresAdapter({
    // pg treats sslmode=require (set by the Prisma Postgres integration) as verify-full and warns that this changes
    // in pg 9; stating verify-full keeps today's behaviour (certificate checked) and silences the warning
    // Runtime goes through Prisma's pooler (DATABASE_URL_POOLED): the role allows only 45 connections and every
    // function instance has its own pool. Migrations (vercel-build) clear it and use the direct DATABASE_URL.
    pool: {
      connectionString: (process.env.DATABASE_URL_POOLED || process.env.DATABASE_URL || "").replace(/([?&]sslmode=)(prefer|require|verify-ca)\b/, "$1verify-full"),
      max: 5,
      idleTimeoutMillis: 5000,
    },
    // dev pushes schema changes directly; production applies migrations (npm run vercel-build)
    push: process.env.PAYLOAD_DB_PUSH !== "false",
  }),
  sharp,
  cors: origins,
  csrf: origins,
  onInit: async (payload) => {
    // closes idle connections before Vercel suspends the instance; otherwise sleeping instances keep holding them
    attachDatabasePool((payload.db as unknown as { pool: Pool }).pool);
    await seedAdmin(payload);
  },
  // without a key (local dev) Payload writes mails to the console
  email: process.env.RESEND_API_KEY && fromAddress
    ? resendAdapter({ apiKey: process.env.RESEND_API_KEY, defaultFromAddress: fromAddress, defaultFromName: "Mehr vom guten Leben" })
    : undefined,
  plugins: [
    vercelBlobStorage({
      // without a token (local dev) uploads go to ./media
      enabled: Boolean(process.env.BLOB_READ_WRITE_TOKEN),
      alwaysInsertFields: true,
      collections: { media: true, "voice-notes": true },
      // browser uploads straight to Blob: voice memos can exceed Vercel's 4.5 MB request limit
      clientUploads: true,
      token: process.env.BLOB_READ_WRITE_TOKEN,
    }),
  ],
});
