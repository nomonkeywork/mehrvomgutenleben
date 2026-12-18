/** Only same-site paths, so the preview routes cannot be used as an open redirect. */
export const safePath = (value: string | null | undefined): string =>
  value && value.startsWith("/") && !value.startsWith("//") && !value.includes("\\") ? value : "/";

/** URL the admin opens in the live preview pane (side by side) and for the preview button. */
export const previewUrl = (path: string) => `/next/preview?path=${encodeURIComponent(path)}`;
