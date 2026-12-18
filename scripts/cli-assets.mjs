// Payload's CLI (migrate, generate:importmap, seed) runs outside Next.js, which normally turns
// `import img from "x.jpg"` into StaticImageData. The CMS schema reads lib/content, which imports photos,
// so here image imports resolve to a stub that carries the file path (the seed uploads from it).
import { registerHooks } from "node:module";
import { fileURLToPath } from "node:url";

registerHooks({
  load(url, context, next) {
    // tsx appends a namespace query to file URLs, so match the path only
    if (url.startsWith("file:") && /\.(jpe?g|png|webp|avif|gif)$/i.test(new URL(url).pathname)) {
      const stub = { src: fileURLToPath(url), width: 0, height: 0 };
      return { format: "module", shortCircuit: true, source: `export default ${JSON.stringify(stub)};` };
    }
    return next(url, context);
  },
});
