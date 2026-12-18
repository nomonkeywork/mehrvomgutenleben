import type { Metadata } from "next";
import "./globals.css";
import { fontVariables } from "./fonts";
import { themeCss } from "@/lib/theme";
import { getContent } from "@/cms/content";
import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";
import DraftTools from "@/components/preview/DraftTools";
import { Suspense } from "react";

export async function generateMetadata(): Promise<Metadata> {
  const { site } = await getContent("website");
  return {
    title: { default: site.title, template: `%s · ${site.brand}` },
    description: site.description,
  };
}

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const [{ nav, navCta, phone, site }, theme] = await Promise.all([getContent("website"), getContent("design")]);
  return (
    <html
      lang="de" data-theme="therapy"
      className={`${fontVariables} h-full antialiased`}
    >
      <head>
        {/* Colours, fonts and corners from the CMS page "Design"; themeCss only lets plain CSS values through. */}
        <style dangerouslySetInnerHTML={{ __html: themeCss(theme) }} />
      </head>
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
