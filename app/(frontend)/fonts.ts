import { DM_Serif_Display, Figtree, Fraunces, Geist, Geist_Mono, Inter, Lora, Nunito_Sans, Playfair_Display, Source_Sans_3, Young_Serif } from "next/font/google";
import localFont from "next/font/local";
import type { FontKey } from "@/lib/theme";

// All fonts are self-hosted (no requests to Google). The page only downloads the ones the theme uses; preload only the defaults.
// (next/font needs a module-level const with literal options per font, hence the repetition.)
const geist = Geist({ variable: "--font-geist", subsets: ["latin"] });
const youngSerif = Young_Serif({ variable: "--font-young-serif", weight: "400", subsets: ["latin", "latin-ext"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

const inter = Inter({ subsets: ["latin", "latin-ext"], preload: false, variable: "--font-inter" });
const nunitoSans = Nunito_Sans({ subsets: ["latin", "latin-ext"], preload: false, variable: "--font-nunito-sans" });
const sourceSans = Source_Sans_3({ subsets: ["latin", "latin-ext"], preload: false, variable: "--font-source-sans" });
const figtree = Figtree({ subsets: ["latin", "latin-ext"], preload: false, variable: "--font-figtree" });
const fraunces = Fraunces({ subsets: ["latin", "latin-ext"], preload: false, variable: "--font-fraunces" });
const playfairDisplay = Playfair_Display({ subsets: ["latin", "latin-ext"], preload: false, variable: "--font-playfair-display" });
const lora = Lora({ subsets: ["latin", "latin-ext"], preload: false, variable: "--font-lora" });
const dmSerifDisplay = DM_Serif_Display({ subsets: ["latin", "latin-ext"], preload: false, weight: "400", variable: "--font-dm-serif-display" });
// Meike's brand font (logo, letterhead), from her design files; variable weight 100–700
const josefinSans = localFont({ src: "../../lib/fonts/josefin-sans/JosefinSans-VariableFont_wght.woff2", weight: "100 700", preload: false, variable: "--font-josefin-sans" });

const fonts: Record<FontKey, { variable: string; style: { fontFamily: string } }> = {
  geist,
  inter,
  "nunito-sans": nunitoSans,
  "source-sans": sourceSans,
  figtree,
  "young-serif": youngSerif,
  fraunces,
  "playfair-display": playfairDisplay,
  lora,
  "dm-serif-display": dmSerifDisplay,
  "josefin-sans": josefinSans,
};

export const fontVariables = [...Object.values(fonts), geistMono].map((f) => f.variable).join(" ");

/** The admin (app/(payload)/layout.tsx) can't put classes on <html>, so it gets the faces as plain CSS:
 *  Geist for text, the heading font from the CMS page "Design" for titles. */
export const adminFontCss = (heading: string) =>
  `:root{--font-body:${geist.style.fontFamily},system-ui,sans-serif;--font-serif:${(fonts[heading as FontKey] ?? youngSerif).style.fontFamily},Georgia,serif}`;
