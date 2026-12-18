import { test } from "node:test";
import assert from "node:assert/strict";
import { igCaption, isSignedSlide, signedSlidePath } from "./instagram.ts";

process.env.PAYLOAD_SECRET = "test-secret";

test("signed slide links: valid, wrong slide/post/sig and expired are rejected", () => {
  const exp = Math.floor(Date.now() / 1000) + 3600;
  const sig = new URL(signedSlidePath(7, 2, exp), "https://x").searchParams.get("sig")!;
  assert.ok(isSignedSlide("7", 2, exp, sig));
  assert.ok(!isSignedSlide("7", 3, exp, sig));
  assert.ok(!isSignedSlide("8", 2, exp, sig));
  assert.ok(!isSignedSlide("7", 2, exp, sig.slice(1) + "x"));
  assert.ok(!isSignedSlide("7", 2, exp, ""));
  assert.ok(!isSignedSlide("7", 2, exp, sig, (exp + 1) * 1000));
});

test("caption joins hashtags and enforces Instagram limits", () => {
  assert.deepEqual(igCaption("Hallo", " #adhs #therapie "), { text: "Hallo\n\n#adhs #therapie" });
  assert.equal(igCaption("", null).text, "");
  assert.match(igCaption("x".repeat(2201)).error!, /2200/);
  assert.match(igCaption("", Array.from({ length: 31 }, (_, i) => `#tag${i}`).join(" ")).error!, /30/);
});
