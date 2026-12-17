// Copy verbatim from mehrvomgutenleben.de/online-therapie/adhs-therapie.
import { BOOKING, type Item, type Link } from "@/lib/content";
import type { Package } from "@/components/ui/PackageCards";

const lede =
  "Diagnostik, Kognitive Verhaltenstherapie und alltagstaugliche Strategien für Erwachsene und junge Erwachsene. Online per Videocall, auf Deutsch und Englisch.";

// Service ids from lib/schedule.ts preselect the package in the booking form.
const anfragen = (id: string): Link => ({ label: "Paket anfragen", href: `/termin-buchen?service=${id}#buchen` });

export const adhsTherapie = {
  meta: { title: "ADHS Therapie online: Diagnostik, KVT und Strategien für Erwachsene", description: lede },

  header: {
    eyebrow: "ADHS IM ERWACHSENENALTER",
    title: "ADHS-Therapie online",
    lede,
    actions: [
      { label: "Kostenloses Erstgespräch", href: BOOKING },
      { label: "Zu den ADHS Paketen", href: "#pakete" },
    ] satisfies Link[],
  },

  verstehen: {
    eyebrow: "ADHS IM ERWACHSENENALTER",
    title: "ADHS erkennen und verstehen",
    paragraphs: [
      "Viele Erwachsene und junge Erwachsene erleben seit Jahren innere Unruhe, Konzentrationsprobleme, chaotische Organisation oder emotionale Achterbahnfahrten – ohne zu wissen, dass dahinter eine ADHS stehen kann. Besonders Frauen werden oft erst spät diagnostiziert, weil sie eher als verträumt, verpeilt oder „zu sensibel\" wahrgenommen werden als „hyperaktiv\".",
      "Vielleicht erkennst du dich wieder in Aufschieberitis, angefangenen Projekten, Selbstzweifeln oder dem Gefühl, ständig „anders\" zu sein.",
      "Wenn du den Verdacht hast, dass bei dir eine ADHS vorliegen könnte, kann eine sorgfältige Diagnostik sehr entlastend sein – und der erste Schritt zu mehr Selbstverständnis, passenden Strategien und weiterer Behandlung.",
      "Als Heilpraktikerin für Psychotherapie biete ich eine strukturierte ADHS-Diagnostik im Erwachsenenalter an (inklusive ausführlicher Anamnese, standardisierter Fragebögen und differenzialdiagnostischer Einschätzung). Für die körperliche Untersuchung, die medizinische Einschätzung und eine gegebenenfalls notwendige Medikation überweise ich an kooperierende Fachärzt:innen.",
      "Neben der Diagnostik unterstütze ich dich in der therapeutischen und coachenden Begleitung – zum Beispiel dabei, deinen Alltag besser zu strukturieren, mit deinen Ressourcen zu arbeiten und freundlichere innere Geschichten über dich selbst zu entwickeln.",
    ],
  },

  ablauf: {
    eyebrow: "ABLAUF",
    title: "So läuft die ADHS-Diagnostik bei mir ab",
    intro: "Der genaue Ablauf kann je nach Situation leicht variieren; typischerweise sieht er so aus:",
    steps: [
      {
        title: "Erstgespräch & Anamnese",
        text: "90 Minuten. Wir klären deine aktuelle Situation, Symptome und deine bisherige Geschichte: Schule, Beruf, Beziehungen, gesundheitliche Hintergründe. Du bringst mit, was du schon weißt oder vermutest; ich stelle strukturierte Fragen und schaue mit dir gemeinsam auf typische ADHS-Muster bei Erwachsenen.",
      },
      {
        title: "Fragebögen & Differenzialdiagnostik",
        text: "Du erhältst ausgewählte, wissenschaftlich fundierte Fragebögen und Screening-Instrumente, die wir gemeinsam auswerten. Dabei berücksichtige ich auch andere mögliche Erklärungen (z.B. Depression, Angst, Erschöpfung), damit wir nicht vorschnell alles „ADHS\" nennen.",
      },
      {
        title: "Auswertung & Ergebnisbesprechung",
        text: "In einem ausführlichen Gespräch gehen wir die Ergebnisse gemeinsam durch. Du erhältst eine klare Einordnung, was für oder gegen eine ADHS spricht und welche nächsten Schritte sinnvoll sind. Auf Wunsch bekommst du eine zusammenfassende Rückmeldung für eine fachärztliche Abklärung.",
      },
      {
        title: "Weiterführende Begleitung",
        text: "Wenn du möchtest, begleite ich dich im Anschluss therapeutisch und im Coaching – zum Beispiel bei Struktur im Alltag, Prioritäten, Umgang mit Emotionen, Selbstwert, Beziehungen oder beruflichen Entscheidungen.",
      },
    ] satisfies Item[],
  },

  pakete: {
    eyebrow: "ADHS Pakete",
    title: "Strukturierte Begleitung für deinen Weg",
    intro: "Wähle das Paket, das zu deiner Situation passt. Alle Pakete beginnen mit einer ausführlichen Anamnese.",
    items: [
      {
        badge: "EINSTIEG",
        name: "ADHS Clarity Kickstart",
        price: "820 €",
        text: "Für dich, wenn du wissen möchtest, ob ADHS bei dir eine Rolle spielt und was das konkret für deinen Alltag bedeutet. Ausführliche Anamnese, Diagnostik und erste Strategien.",
        bullets: ["1 × 90 Min. Erstgespräch / Anamnese", "4 × 50 Min. Sitzungen", "5 Sitzungen insgesamt"],
        cta: anfragen("paket-adhs-clarity-kickstart"),
      },
      {
        badge: "BELIEBT",
        name: "ADHS Deep Dive",
        price: "1.260 €",
        text: "Ideal, wenn du nach der Diagnostik tiefer einsteigen möchtest. Wir arbeiten an Struktur, Routinen, Prioritäten und deinem Selbstbild – mit Blick auf Zuhause, Beziehungen und Arbeit.",
        bullets: ["1 × 90 Min. Erstgespräch / Anamnese", "7 × 50 Min. Sitzungen", "8 Sitzungen insgesamt"],
        cta: anfragen("paket-adhs-deep-dive"),
      },
      {
        badge: "INTENSIV",
        name: "ADHS Journey",
        price: "1.860 €",
        text: "Begleitet dich über einen längeren Zeitraum durch Diagnose, Psychoedukation und konkrete Veränderung. Für nachhaltiges Verstehen und anders leben.",
        bullets: ["1 × 90 Min. Erstgespräch / Anamnese", "11 × 50 Min. Sitzungen", "12 Sitzungen insgesamt"],
        cta: anfragen("paket-adhs-journey"),
      },
    ] satisfies Package[],
  },

  geschichte: {
    eyebrow: "WARUM ICH ADHS VERSTEHE",
    title: "Meine eigene ADHS-Diagnose kam spät",
    paragraphs: [
      "Ein wichtiger Wendepunkt in meinem Leben war meine eigene ADHS-Diagnose im Erwachsenenalter mit 52 Jahren. Plötzlich ergaben viele alte Muster Sinn: dieses ständige „zu sensibel, zu viel, zu bunt, zu anders\".",
      "Statt einfach nur „irgendwie falsch\" zu sein, bekam mein Erleben einen Namen und damit auch neue Möglichkeiten, liebevoller mit mir umzugehen und meinen Alltag anders zu strukturieren.",
      "Diese Erfahrung fließt direkt in meine Arbeit ein: Ich weiß, wie es sich anfühlt, sich jahrelang zu fragen „Was stimmt nicht mit mir?\" und wie befreiend es sein kann, sich endlich zu verstehen.",
    ],
  },

  faq: {
    eyebrow: "HÄUFIGE FRAGEN",
    title: "Fragen zur ADHS-Diagnostik",
    items: [
      {
        q: "Darfst du als Heilpraktikerin ADHS diagnostizieren?",
        a: "Als Heilpraktikerin für Psychotherapie biete ich eine strukturierte ADHS-Verdachtsdiagnostik an – inklusive Anamnese, standardisierter Fragebögen und differenzialdiagnostischer Einschätzung. Für die abschließende medizinische Diagnose und eine gegebenenfalls notwendige Medikation überweise ich an kooperierende Fachärzt:innen.",
      },
      {
        q: "Arbeitest du auch mit jungen Erwachsenen?",
        a: "Ja, ich arbeite auch mit jungen Erwachsenen. Das genaue Alter klären wir im Vorgespräch – in Ausnahmefällen begleite ich auch jüngere Klient:innen.",
      },
      {
        q: "Werden die Kosten von der Krankenkasse übernommen?",
        a: "Ich arbeite in einer Privatpraxis ohne Kassenzulassung. Die Kosten sind in der Regel selbst zu tragen. Einige private Krankenversicherungen oder Zusatzversicherungen erstatten Heilpraktikerleistungen ganz oder teilweise – bitte kläre das vorab mit deiner Versicherung.",
      },
      {
        q: "Wie läuft die Therapie online ab?",
        a: "Alle Sitzungen finden per Videocall statt. Du brauchst nur eine stabile Internetverbindung und einen ruhigen Ort. Auf Anfrage sind auch Präsenz-Sitzungen in Hannover/Wedemark möglich.",
      },
      {
        q: "Muss ich ein Paket buchen oder kann ich auch Einzelsitzungen nehmen?",
        a: "Beides ist möglich. Die Pakete bieten einen strukturierten Rahmen, aber du kannst auch mit Einzelsitzungen arbeiten. Das klären wir im kostenlosen Kennenlerngespräch.",
      },
    ],
  },
};
