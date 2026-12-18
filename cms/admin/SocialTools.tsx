"use client";

import { Button, useDocumentInfo, useFormFields, useFormModified, useRowLabel } from "@payloadcms/ui";
import { useState } from "react";
import { SocialHelp } from "./SocialHelp";

const TEMPLATE_LABELS: Record<string, string> = { hook: "Titelbild", mythos: "Mythos & Fakt", inhalt: "Inhalt", tool: "Alltagstool", zitat: "Zitat", cta: "Aufruf" };

/** Row label in the slides list: "3 · Inhalt – Warum dein Kopf …" */
export function SlideRowLabel() {
  const { data, rowNumber } = useRowLabel<{ template?: string; title?: string }>();
  const title = (data?.title ?? "").replace(/\s+/g, " ").trim();
  return (
    <span>
      {(rowNumber ?? 0) + 1} · {TEMPLATE_LABELS[data?.template ?? ""] ?? "Slide"}
      {title ? ` – ${title.length > 48 ? `${title.slice(0, 48)}…` : title}` : ""}
    </span>
  );
}

/** Sidebar: AI draft, slide previews, downloads, copy caption. Works on the saved version of the post. */
export function SocialTools({ ai = false }: { ai?: boolean }) {
  const { id, savedDocumentData } = useDocumentInfo();
  const modified = useFormModified();
  const rows = Number(useFormFields(([f]) => f.slides?.value) ?? 0);
  const caption = String(useFormFields(([f]) => f.caption?.value) ?? "");
  const hashtags = String(useFormFields(([f]) => f.hashtags?.value) ?? "");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);
  // new image URLs after every save, so the previews never show a cached older version
  const version = encodeURIComponent(String(savedDocumentData?.updatedAt ?? ""));

  if (!id)
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 24 }}>
        <SocialHelp full />
        <p style={{ fontSize: 13, opacity: 0.7, margin: 0 }}>Nach dem ersten Speichern erscheinen hier Entwurf, Vorschau und Download.</p>
      </div>
    );
  const api = `/api/social-posts/${id}`;

  async function draft() {
    if (modified) return setMsg("Bitte zuerst speichern, dann den Entwurf erstellen.");
    if (rows && !confirm("Vorhandene Slides und Caption werden durch einen neuen Entwurf ersetzt. Fortfahren?")) return;
    setBusy(true);
    setMsg("Entwurf wird erstellt … (ca. 20–60 Sekunden)");
    try {
      const res = await fetch(`${api}/draft`, { method: "POST", credentials: "include" });
      const body = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) throw new Error(body.error || `Fehler ${res.status}`);
      window.location.reload(); // load the new fields into the form
    } catch (e) {
      setMsg(e instanceof Error ? e.message : "Entwurf fehlgeschlagen");
      setBusy(false);
    }
  }

  async function copy() {
    await navigator.clipboard.writeText([caption, hashtags].filter(Boolean).join("\n\n"));
    setMsg("Caption und Hashtags kopiert.");
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 24 }}>
      <SocialHelp full />
      {ai ? (
        <Button buttonStyle="primary" size="medium" margin={false} disabled={busy} onClick={draft}>
          {busy ? "Bitte warten …" : rows ? "Neuen KI-Entwurf erstellen" : "Entwurf mit KI erstellen"}
        </Button>
      ) : (
        <p style={{ fontSize: 13, margin: 0, opacity: 0.8 }}>Entwurf: im Claude-Skill „meike-social-posts“ schreiben lassen, die Antwort im Tab „Idee“ unter „Ausgabe aus Claude einfügen“ einfügen und speichern.</p>
      )}
      {msg && <p style={{ fontSize: 13, margin: 0 }}>{msg}</p>}

      {rows > 0 && (
        <>
          <div style={{ fontSize: 13, opacity: 0.7 }}>Vorschau {modified ? "(gespeicherter Stand – zum Aktualisieren speichern)" : ""}</div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 6 }}>
            {Array.from({ length: rows }, (_, i) => (
              <a key={i} href={`${api}/slide/${i + 1}.png?v=${version}`} target="_blank" rel="noreferrer" title={`Slide ${i + 1} öffnen`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`${api}/slide/${i + 1}.png?v=${version}`} alt={`Slide ${i + 1}`} loading="lazy" style={{ width: "100%", aspectRatio: "4 / 5", objectFit: "cover", borderRadius: 6, background: "#dfeae5" }} />
              </a>
            ))}
          </div>
          <Button el="anchor" url={`${api}/slides.zip?v=${version}`} buttonStyle="secondary" size="medium" margin={false}>
            Alle Slides herunterladen (ZIP)
          </Button>
        </>
      )}
      {caption && (
        <Button buttonStyle="secondary" size="medium" margin={false} onClick={copy}>
          Caption + Hashtags kopieren
        </Button>
      )}
    </div>
  );
}
