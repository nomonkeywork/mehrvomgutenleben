import type { Metadata } from "next";
import { Geist, Geist_Mono, Young_Serif } from "next/font/google";
import "./globals.css";
import { getContent } from "@/cms/content";
import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";
import DraftTools from "@/components/preview/DraftTools";
import { Suspense } from "react";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const youngSerif = Young_Serif({
  variable: "--font-young-serif",
  weight: "400",
  subsets: ["latin", "latin-ext"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export async function generateMetadata(): Promise<Metadata> {
  const { site } = await getContent("website");
  return {
    title: { default: site.title, template: `%s · ${site.brand}` },
    description: site.description,
  };
}

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const { nav, navCta, phone, site } = await getContent("website");
  return (
    <html
      lang="de" data-theme="therapy"
      className={`${geistSans.variable} ${geistMono.variable} ${youngSerif.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {/* Without JS nothing would un-hide the animated elements. */}
        <noscript dangerouslySetInnerHTML={{ __html: "<style>[data-reveal]>*,[data-anim]{visibility:visible!important}</style>" }} />
        <Navbar nav={nav} navCta={navCta} phone={phone} brand={site.brand} />
        {children}
        {/* draftMode() is per request; the rest of the page stays prerendered */}
        <Suspense fallback={null}>
          <DraftTools />
        </Suspense>
        <Footer />
      </body>
    </html>
  );
}
