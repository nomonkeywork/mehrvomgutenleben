// The site theme, editable in the CMS ("Design"). These are the defaults; app/(frontend)/globals.css holds the same
// values for DaisyUI, but the layout always writes the CMS values over them (themeCss).

export const colors = {
  primary: "oklch(50% 0.08 180)",
  primaryContent: "#f4f8f6",
  secondary: "oklch(89.6% 0.0631 170.97)",
  secondaryContent: "#133b38",
  accent: "oklch(64.6% 0.2588 2.9)",
  accentContent: "#ffffff",
  neutral: "#133b38",
  neutralContent: "#f4f8f6",
  base100: "#f4f8f6",
  base200: "#dfeae5",
  base300: "#bfd0c9",
  baseContent: "#133b38",
  aura: "oklch(68% 0.12 171 / 0.6)",
  ctaOverlay: "oklch(40% 0.07 180 / 0.85)",
};

/** Self-hosted fonts to choose from (loaded in app/(frontend)/fonts.ts). */
export const FONTS = {
  geist: "Geist",
  inter: "Inter",
  "nunito-sans": "Nunito Sans",
  "source-sans": "Source Sans 3",
  figtree: "Figtree",
  "young-serif": "Young Serif",
  fraunces: "Fraunces",
  "playfair-display": "Playfair Display",
  lora: "Lora",
  "dm-serif-display": "DM Serif Display",
  "josefin-sans": "Josefin Sans",
};
export type FontKey = keyof typeof FONTS;

export const fonts = { body: "geist" as FontKey, heading: "young-serif" as FontKey };

export const RADII = { "0rem": "Eckig", "0.25rem": "Leicht gerundet", "0.375rem": "Gerundet (klein)", "0.5rem": "Gerundet", "1rem": "Stark gerundet", "2rem": "Stark rund", "9999px": "Pille" };
export const shape = { box: "0.5rem", button: "9999px", field: "0.375rem" };

export const theme = { colors, fonts, shape };
export type Theme = typeof theme;

// Plain colour values only: they are written into a <style> tag, so nothing that could end the rule.
const COLOR = /^(#[0-9a-f]{3,8}|(rgba?|hsla?|oklch|oklab|lab|lch)\([\w.,%\s/+-]*\))$/i;
export const isColor = (v: unknown) => typeof v === "string" && COLOR.test(v.trim());

const CSS_VAR: Record<keyof typeof colors, string> = {
  primary: "--color-primary", primaryContent: "--color-primary-content",
  secondary: "--color-secondary", secondaryContent: "--color-secondary-content",
  accent: "--color-accent", accentContent: "--color-accent-content",
  neutral: "--color-neutral", neutralContent: "--color-neutral-content",
  base100: "--color-base-100", base200: "--color-base-200", base300: "--color-base-300", baseContent: "--color-base-content",
  aura: "--color-aura", ctaOverlay: "--color-cta-overlay",
};

/** CSS for the theme; anything invalid falls back to the default, so a bad value can't break or inject into the page. */
export function themeCss(t: Theme): string {
  const vars = Object.entries(CSS_VAR).map(([k, css]) => {
    const v = t.colors[k as keyof typeof colors];
    return `${css}:${isColor(v) ? v.trim() : colors[k as keyof typeof colors]}`;
  });
  const font = (k: string, d: FontKey) => `var(--font-${k in FONTS ? k : d})`;
  vars.push(`--font-body:${font(t.fonts.body, fonts.body)}`, `--font-heading:${font(t.fonts.heading, fonts.heading)}`);
  const radius = (v: string, d: string) => (v in RADII ? v : d);
  vars.push(`--radius-box:${radius(t.shape.box, shape.box)}`, `--radius-button:${radius(t.shape.button, shape.button)}`, `--radius-field:${radius(t.shape.field, shape.field)}`, `--radius-selector:${radius(t.shape.field, shape.field)}`);
  return `:root[data-theme]{${vars.join(";")}}`;
}
