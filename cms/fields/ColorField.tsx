"use client";
import { TextField, useField } from "@payloadcms/ui";
import type { TextFieldClientComponent } from "payload";
import { useEffect, useRef, useState } from "react";
import { colors } from "@/lib/theme";

// Palette as in immer-bio's colour picker: the brand colours first, then each hue light/medium/dark, then neutrals.
const BRAND: [string, string][] = [
  ["Hauptfarbe", colors.primary], ["Logo-Türkis", colors.secondary], ["Call-to-Action", colors.accent],
  ["Dunkel", colors.neutral], ["Hintergrund", colors.base100], ["Abschnitte", colors.base200], ["Linien", colors.base300], ["Weiß", "#ffffff"],
];
const HUES: [string, string, string, string][] = [
  ["Rot", "#fca5a5", "#ef4444", "#991b1b"],
  ["Orange", "#fdba74", "#f97316", "#9a3412"],
  ["Bernstein", "#fcd34d", "#f59e0b", "#92400e"],
  ["Gelb", "#fde047", "#eab308", "#854d0e"],
  ["Limette", "#bef264", "#84cc16", "#3f6212"],
  ["Grün", "#86efac", "#22c55e", "#166534"],
  ["Türkis", "#5eead4", "#14b8a6", "#115e59"],
  ["Himmelblau", "#7dd3fc", "#0ea5e9", "#075985"],
  ["Blau", "#93c5fd", "#3b82f6", "#1e40af"],
  ["Violett", "#c4b5fd", "#8b5cf6", "#5b21b6"],
  ["Pink", "#f9a8d4", "#ec4899", "#9d174d"],
];
const NEUTRALS = ["#ffffff", "#f5f5f4", "#a8a29e", "#57534e", "#292524", "#000000"];

/** Alpha (0–1) of any CSS colour, read by letting the browser paint it. */
function alphaOf(c: string) {
  const ctx = document.createElement("canvas").getContext("2d", { willReadFrequently: true });
  if (!ctx || !c) return 1;
  ctx.fillStyle = c;
  ctx.fillRect(0, 0, 1, 1);
  return ctx.getImageData(0, 0, 1, 1).data[3] / 255;
}

/** Same colour with the given transparency, so the hover ring / overlay fields keep theirs. */
function withAlpha(c: string, a: number) {
  if (a >= 1) return c;
  if (c.startsWith("#")) return c + Math.round(a * 255).toString(16).padStart(2, "0");
  return c.replace(/\)$/, ` / ${Math.round(a * 100) / 100})`);
}

const grid = (cols: number) => ({ display: "grid", gridTemplateColumns: `repeat(${cols}, 1.75rem)`, gap: 4 });

/** Text field for a CSS colour, plus a swatch that opens a palette. */
export const ColorField: TextFieldClientComponent = (props) => {
  const { value = "", setValue } = useField<string>({ path: props.path });
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const close = (e: Event) => {
      if (e instanceof KeyboardEvent ? e.key === "Escape" : !root.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("mousedown", close);
      document.removeEventListener("keydown", close);
    };
  }, [open]);

  const pick = (c: string) => {
    setValue(withAlpha(c, value.includes("/") || /^#[0-9a-f]{8}$/i.test(value) ? alphaOf(value) : 1));
    setOpen(false);
  };
  const swatch = (c: string, label: string, key: string) => {
    const on = value.replace(/\s*\/.*\)$/, ")").toLowerCase() === c.toLowerCase();
    return (
      <button
        key={key}
        type="button"
        title={`${label} ${c}`}
        aria-label={`${label} ${c}`}
        aria-pressed={on}
        onClick={() => pick(c)}
        style={{ width: "1.75rem", height: "1.75rem", borderRadius: 6, background: c, cursor: "pointer", padding: 0, border: on ? "2px solid var(--theme-text)" : "1px solid rgb(0 0 0 / 0.12)", boxShadow: on ? "0 0 0 2px var(--theme-bg) inset" : undefined }}
      />
    );
  };

  return (
    <div ref={root} style={{ display: "flex", gap: 12, alignItems: "flex-start", position: "relative" }}>
      <button
        type="button"
        aria-label="Farbe aus Palette wählen"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        style={{ flex: "none", width: 40, height: 40, marginTop: 26, borderRadius: 6, border: "1px solid var(--theme-elevation-250)", background: value || "transparent", cursor: "pointer", padding: 0 }}
      />
      {open && (
        <div role="dialog" aria-label="Farbpalette" style={{ position: "absolute", top: 72, left: 0, zIndex: 50, padding: 12, borderRadius: 12, background: "var(--theme-bg)", border: "1px solid var(--theme-elevation-150)", boxShadow: "0 10px 30px rgb(0 0 0 / 0.15)" }}>
          <div style={{ fontSize: 12, marginBottom: 6, color: "var(--theme-elevation-600)" }}>Markenfarben</div>
          <div style={grid(8)}>{BRAND.map(([label, c]) => swatch(c, label, "b" + label))}</div>
          <div style={{ fontSize: 12, margin: "10px 0 6px", color: "var(--theme-elevation-600)" }}>Palette</div>
          {/* one column per hue: light on top, dark at the bottom */}
          <div style={{ ...grid(11), gridTemplateRows: "repeat(3, 1.75rem)", gridAutoFlow: "column" }}>
            {HUES.flatMap(([name, ...shades]) => shades.map((c) => swatch(c, name, c)))}
          </div>
          <div style={{ ...grid(11), marginTop: 8, paddingTop: 8, borderTop: "1px solid var(--theme-elevation-100)" }}>
            {NEUTRALS.map((c) => swatch(c, "Neutral", "n" + c))}
          </div>
          <div style={{ fontSize: 12, marginTop: 10, color: "var(--theme-elevation-500)" }}>Eigene Farbe: Wert rechts eintragen, z. B. #133b38</div>
        </div>
      )}
      <div style={{ flex: 1 }}>
        <TextField {...props} />
      </div>
    </div>
  );
};
