"use client";
import { Button, Drawer, useModal } from "@payloadcms/ui";
import type { ReactNode } from "react";

// "Anleitung": how Social Posts work, in a drawer from the right. Shown above the list and in the post's sidebar.

const SLUG = "social-help";

const H = ({ children }: { children: ReactNode }) => <h3 style={{ margin: "28px 0 8px", fontSize: 18 }}>{children}</h3>;
const muted = { color: "var(--theme-elevation-600)" } as const;

export function SocialHelp({ full = false }: { full?: boolean }) {
  const { openModal } = useModal();
  return (
    <>
      <div style={{ marginBottom: full ? 4 : 16 }}>
        <Button buttonStyle="secondary" size={full ? "medium" : "small"} margin={false} onClick={() => openModal(SLUG)} extraButtonProps={{ style: full ? { width: "100%" } : undefined }}>
          Anleitung: So funktionieren Social Posts
        </Button>
      </div>
      <Drawer slug={SLUG} title="Anleitung: Social Posts">
        <div style={{ maxWidth: 720, lineHeight: 1.6, paddingBottom: 48 }}>
          <p style={{ marginTop: 0 }}>
            Aus einer Idee wird hier ein fertiger Instagram-Post: Slides als Bilder im Design der Website (1080 × 1350 px), dazu Caption, Hashtags und Alternativtexte.
            Es gibt zwei Wege zum Entwurf. Danach ist der Ablauf gleich.
          </p>

          <H>Weg A: Entwurf mit dem Claude-Skill</H>
          <ol>
            <li>In der Claude-App den Skill „meike-social-posts“ nutzen: Sprachnotiz, Stichpunkte oder nur ein Thema schicken.</li>
            <li>Die Antwort komplett kopieren (Kopieren-Symbol unter der Antwort).</li>
            <li>Hier „Neu erstellen“, ein Thema eintragen und im Tab „Idee“ die Antwort in „Ausgabe aus Claude einfügen“ einfügen.</li>
            <li>„Speichern“. Säule, Format, Slides, Caption, Hashtags, Alternativtexte und Prüfhinweise werden übernommen, der Status springt auf „Entwurf“.</li>
          </ol>

          <H>Weg B: KI-Entwurf direkt hier</H>
          <ol>
            <li>„Neu erstellen“, Thema eintragen, wenn gewünscht Content-Säule und Format wählen.</li>
            <li>Im Tab „Idee“ Stichpunkte schreiben (oder mit der Handy-Tastatur diktieren) und/oder eine Sprachnotiz hochladen (Aufnahme vom Handy, z. B. m4a oder mp3).</li>
            <li>„Speichern“, dann rechts „Entwurf mit KI erstellen“. Das dauert etwa 20 bis 60 Sekunden; die Sprachnotiz wird dabei in Text umgewandelt.</li>
            <li>Ein neuer Entwurf ersetzt vorhandene Slides und Caption.</li>
          </ol>

          <H>Bearbeiten</H>
          <ul>
            <li>
              <strong>Tab „Slides“:</strong> Jede Slide hat eine Vorlage. „Titelbild (Hook)“ für die erste Slide, „Mythos & Fakt“ (Titel = Mythos, Text = Fakt), „Inhalt“,
              „Alltagstool“ (ein Schritt pro Zeile), „Zitat“ (Text = wer es sagt) und „Aufruf (CTA)“ (Überzeile = Text des Buttons). Ein „hervorgehobenes Wort“ erscheint in der Akzentfarbe.
              Die Reihenfolge lässt sich per Ziehen ändern.
            </li>
            <li><strong>Tab „Caption“:</strong> Caption und Hashtags, bei Reels zusätzlich das Reel-Skript.</li>
            <li><strong>„Bitte prüfen“</strong> (rechts): Hinweise der KI zu Formulierungen, Zahlen oder Ergänzungen, die nicht von dir stammen. Vor dem Posten lesen.</li>
            <li>Die Vorschau rechts zeigt den gespeicherten Stand: nach Änderungen erst speichern.</li>
          </ul>

          <H>Posten auf Instagram</H>
          <ol>
            <li>„Alle Slides herunterladen (ZIP)“: Bilder in der richtigen Reihenfolge (01, 02 …) und die Caption als Textdatei. Aufs Handy bringen, z. B. per AirDrop.</li>
            <li>In Instagram einen Beitrag mit mehreren Bildern anlegen und die Slides in dieser Reihenfolge auswählen.</li>
            <li>„Caption + Hashtags kopieren“ und in Instagram einfügen.</li>
            <li>Alternativtexte: in Instagram unter „Erweiterte Einstellungen“ → Alternativtext, je Bild aus dem Tab „Slides“.</li>
            <li>Danach hier den Status auf „Gepostet“ setzen und den Link zum Post eintragen.</li>
          </ol>

          <H>Status und Planung</H>
          <p>
            Idee → Entwurf → Freigegeben → Geplant (mit Datum unter „Geplant für“) → Gepostet. In der Liste lässt sich nach Status und Datum sortieren und filtern.
            Richtwert aus dem Skill: zwei Karussells und ein Reel pro Woche.
          </p>

          <H>Vor dem Posten immer prüfen</H>
          <ul>
            <li>Keine Heilversprechen und keine Ferndiagnosen („kann helfen“ statt „heilt“).</li>
            <li>Keine erkennbaren Klient:innen-Geschichten, keine Zitate ohne Freigabe.</li>
            <li>Keine Aussagen zu Medikamenten; ADHS-Diagnostik als Verdachtsdiagnostik benennen.</li>
            <li>Bei Angst, Panik oder Krisen bleibt der Hinweis auf die TelefonSeelsorge am Ende der Caption stehen.</li>
          </ul>

          <p style={{ ...muted, marginTop: 28 }}>
            Farben und Schriften der Slides kommen aus „Design (Farben &amp; Schriften)“. Änderungen dort gelten auch für alle Bilder, die danach heruntergeladen werden.
          </p>
        </div>
      </Drawer>
    </>
  );
}
