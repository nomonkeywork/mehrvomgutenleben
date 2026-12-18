"use client";
import { TextField, useField } from "@payloadcms/ui";
import type { TextFieldClientComponent } from "payload";

/** Text field for a CSS colour plus a swatch that opens the system colour picker. */
const hex = (ns: number[]) => "#" + ns.map((n) => n.toString(16).padStart(2, "0")).join("");

export const ColorField: TextFieldClientComponent = (props) => {
  const { value, setValue } = useField<string>({ path: props.path });
  // The picker needs hex; let the browser convert oklch()/rgb()/… by painting one pixel.
  const rgba = () => {
    const ctx = document.createElement("canvas").getContext("2d", { willReadFrequently: true });
    if (!ctx) return [0, 0, 0, 255];
    ctx.fillStyle = "#000";
    ctx.fillStyle = value || "#000";
    ctx.fillRect(0, 0, 1, 1);
    return [...ctx.getImageData(0, 0, 1, 1).data];
  };
  return (
    <div style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
      <label style={{ position: "relative", flex: "none", width: 40, height: 40, marginTop: 26, borderRadius: 6, border: "1px solid var(--theme-elevation-250)", background: `${value}`, cursor: "pointer" }}>
        <input
          type="color"
          aria-label="Farbe wählen"
          // uncontrolled: set to the current colour right before the picker opens
          onClick={(e) => { e.currentTarget.value = hex(rgba().slice(0, 3)); }}
          // keeps the transparency the colour had (the picker has none)
          onChange={(e) => { const a = rgba()[3]; setValue(e.target.value + (a < 255 ? hex([a]) : "")); }}
          style={{ position: "absolute", inset: 0, opacity: 0, width: "100%", height: "100%", cursor: "pointer" }}
        />
      </label>
      <div style={{ flex: 1 }}>
        <TextField {...props} />
      </div>
    </div>
  );
};
