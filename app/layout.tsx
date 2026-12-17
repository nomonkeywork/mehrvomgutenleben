import type { Metadata } from "next";
import { Geist, Geist_Mono, Young_Serif } from "next/font/google";
import "./globals.css";
import { site } from "@/lib/content";
import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";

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

export const metadata: Metadata = {
  title: { default: site.title, template: `%s · ${site.brand}` },
  description: site.description,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="de" data-theme="therapy"
      className={`${geistSans.variable} ${geistMono.variable} ${youngSerif.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {/* Without JS nothing would un-hide the animated elements. */}
        <noscript dangerouslySetInnerHTML={{ __html: "<style>[data-reveal]>*,[data-anim]{visibility:visible!important}</style>" }} />
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
