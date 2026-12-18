"use client";
import { useLivePreviewContext } from "@payloadcms/ui";
import { useEffect } from "react";
import { previewUrl } from "../preview";

/** Rendered inside a tab: while that tab is open, the live preview shows `path` instead of the global's page (`back`). */
export function PreviewPath({ path, back }: { path: string; back: string }) {
  const { setURL } = useLivePreviewContext();
  useEffect(() => {
    setURL(window.location.origin + previewUrl(path));
    return () => setURL(window.location.origin + previewUrl(back));
  }, [path, back, setURL]);
  return null;
}
