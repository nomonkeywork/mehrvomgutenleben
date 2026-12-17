// DaisyUI aura: spinning ring + glow in currentColor; transparent until hover, then a soft logo-teal hue (deeper so it reads on light grounds).
// --tw-duration is the spin time (DaisyUI reads it; ×4 under reduced motion), so the colour fade gets its own transition instead of duration-*.
// The wrapper's own text is transparent, so the card inside must set its text colour. -m-0.5 offsets the default 2px ring padding so cards keep their size.
export const aura = "aura block text-transparent [transition:color_1s_ease] [--tw-duration:12s] -m-0.5 hover:text-[oklch(68%_0.12_171/0.6)]";
