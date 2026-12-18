import { test } from "node:test";
import assert from "node:assert/strict";
import { isColor, theme, themeCss } from "./theme.ts";

test("isColor accepts plain colours and rejects anything that could escape the style tag", () => {
  for (const ok of ["#fff", "#133b38", "#133b38cc", "oklch(64.6% 0.2588 2.9)", "oklch(68% 0.12 171 / 0.6)", "rgb(1, 2, 3)", "hsl(120deg 50% 50%)"]) assert.ok(isColor(ok), ok);
  for (const bad of ["red;}body{display:none", "</style><script>", "url(x)", "oklch(1 2 3)}", "", 5, null]) assert.ok(!isColor(bad), String(bad));
});

test("themeCss writes the theme and falls back to defaults for invalid values", () => {
  const css = themeCss(theme);
  assert.match(css, /--color-accent:oklch\(64\.6% 0\.2588 2\.9\)/);
  assert.match(css, /--font-heading:var\(--font-young-serif\)/);
  const bad = themeCss({ ...theme, colors: { ...theme.colors, accent: "red}</style>" }, fonts: { body: "x" as never, heading: "lora" }, shape: { box: "9px;", button: "0rem", field: "1rem" } });
  assert.ok(!bad.includes("</style>") && !bad.includes("9px"));
  assert.match(bad, /--color-accent:oklch\(64\.6%/);
  assert.match(bad, /--font-body:var\(--font-geist\);--font-heading:var\(--font-lora\)/);
  assert.match(bad, /--radius-box:0\.5rem;--radius-button:0rem;--radius-field:1rem/);
});
