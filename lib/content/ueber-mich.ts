// German copy verbatim from mehrvomgutenleben.de/ueber-mich.
import { BOOKING, site, type Item, type Link } from "@/lib/content";

export const hero = {
  eyebrow: "ÜBER MICH",
  title: "Über Meike Schumann",
  lede: "Heilpraktikerin für Psychotherapie, ADHS Diagnostik und Coaching. Als Therapeutin online begleite ich Menschen, die sich innerlich oft „zu sensibel, zu viel, zu bunt, zu anders\" fühlen und die sich nach Klarheit, Entlastung und alltagstauglichen Veränderungen sehnen.",
  actions: [
    { label: "Kostenloses Erstgespräch", href: BOOKING },
    { label: "Qualifikationen ansehen", href: "#qualifikationen" },
  ] satisfies Link[],
};

export const meta = { title: "Über mich: Meike Schumann, Therapeutin online", description: hero.lede };

export const story = {
  eyebrow: "MEINE GESCHICHTE",
  title: "Vom Funktionieren zur echten Veränderung",
  paragraphs: [
    "Bevor ich therapeutisch gearbeitet habe, war ich viele Jahre in einem sehr strukturierten, klassischen Berufsleben unterwegs. Ich kenne den Spagat zwischen Funktionieren, hohen Ansprüchen, Verantwortung und gleichzeitig innerem Stress aus eigener Erfahrung.",
    "Der Schritt in die psychotherapeutische Arbeit und ins Coaching war für mich eine bewusste Entscheidung: weg vom bloßen „Durchhalten\", hin zu echter innerer Veränderung, bei mir selbst und bei den Menschen, mit denen ich arbeite.",
    "In meinen Sitzungen findest du einen Raum, in dem du dich nicht rechtfertigen oder kleiner machen musst. Wir schauen gemeinsam auf deine Geschichte, deine Muster und deine Stärken, klar, strukturiert und mit viel Mitgefühl und einer Portion Humor.",
    "Methodisch arbeite ich als Heilpraktikerin für Psychotherapie online vor allem mit Kognitiver Verhaltenstherapie, systemischen Ansätzen, körperorientierten Elementen wie Atem und Yin Yoga und, wenn du möchtest, Human Design als Reflexions-Tool für Entscheidungen und Selbstverständnis.",
  ],
};

export const adhs = {
  eyebrow: "WARUM ICH ADHS VERSTEHE",
  title: "Meine eigene ADHS Diagnose mit 52",
  paragraphs: [
    "Ein wichtiger Wendepunkt in meinem Leben war meine eigene ADHS Diagnose im Erwachsenenalter, 2025, mit 52 Jahren. Plötzlich ergaben viele alte Muster Sinn: dieses ständige „zu sensibel, zu viel, zu bunt, zu anders\".",
    "Statt einfach nur „irgendwie falsch\" zu sein, bekam mein Erleben einen Namen und damit auch neue Möglichkeiten, liebevoller mit mir umzugehen und meinen Alltag anders zu strukturieren.",
    "Diese Erfahrung fließt direkt in meine Arbeit ein: Ich weiß, wie es sich anfühlt, sich jahrelang zu fragen „Was stimmt nicht mit mir?\" und wie befreiend es sein kann, sich endlich zu verstehen.",
  ],
  // Pull quote for the QuoteBand: the second half of the last paragraph above.
  quote:
    "Ich weiß, wie es sich anfühlt, sich jahrelang zu fragen „Was stimmt nicht mit mir?\" und wie befreiend es sein kann, sich endlich zu verstehen.",
  name: site.person,
  sub: "Heilpraktikerin für Psychotherapie, ADHS Diagnostik und Coaching.",
  // Labels are short tags; values are taken from this page's copy.
  facts: [
    { label: "ADHS Diagnose", value: "2025, mit 52 Jahren" },
    { label: "Sprachen", value: "Deutsch und Englisch" },
    { label: "Präsenz", value: "Hannover/Wedemark · Algarve" },
  ],
};

export const qualifications = {
  eyebrow: "WOBEI ICH DIR HELFE",
  title: "Online Therapie bei Depression, Angst, Burnout und Selbstzweifeln",
  intro: "Mit Kognitiver Verhaltenstherapie online und Coaching begleite ich dich bei den Themen, die dein Leben gerade belasten.",
  items: [
    {
      title: "Heilpraktikerin für Psychotherapie",
      text: "Erlaubnis nach Heilpraktikergesetz. Tätig in eigener Privatpraxis für Selbstzahler:innen.",
    },
    {
      title: "Kognitive Verhaltenstherapie (piKVT)",
      text: "Praktische und integrative Kognitive Verhaltenstherapie. Einjährige Ausbildung, 165 Stunden. Mit Fokus auf ADHS, Ängste, Depressionen und Krisen im Erwachsenenalter.",
    },
    {
      title: "Systemische Coaching Ausbildung",
      text: "223 Stunden, Verband niedersächsischer Erwachsenenbildung. Schwerpunkt Persönlichkeitsentwicklung, Business Coaching und Klarheit in Umbruchsituationen und Entscheidungsprozessen.",
    },
    {
      title: "Über 700 Stunden Selbsterfahrung und Supervision",
      text: "Eigene Selbsterfahrung, Supervision und Reflexion in Therapie- und Coachingprozessen als Grundlage für geerdete, reflektierte Arbeit mit Klient:innen.",
    },
    {
      title: "Zertifizierte Yogalehrerin (RYT 200)",
      text: "Yoga Alliance, Ausbildung in Vinyasa Flow und Yin Yoga (2017 bis 2018). Integration von Körper- und Nervensystemarbeit in Therapie und Coaching.",
    },
    {
      title: "MHFA Ersthelferin für psychische Gesundheit",
      text: "Mental Health First Aid, zertifiziert 2024. Fokus auf Früherkennung, Ansprechen und Weiterverweisen bei psychischen Krisen.",
    },
  ] satisfies Item[],
};

export const workStyle = {
  eyebrow: "SO ARBEITE ICH",
  title: "Therapeutin online: So arbeite ich",
  intro: "Als Heilpraktikerin für Psychotherapie online arbeite ich flexibel, evidenzbasiert und individuell auf dich abgestimmt.",
  items: [
    {
      title: "100% online per Videocall",
      text: "Bequem von zuhause, über Doctolib. Auf Anfrage auch Präsenz in Hannover/Wedemark oder zeitweise an der Algarve (Portugal).",
    },
    {
      title: "Deutsch und Englisch",
      text: "Ich arbeite in beiden Sprachen. Ideal für international lebende oder zweisprachige Klient:innen.",
    },
    {
      title: "Evidenzbasierte Methoden",
      text: "Kognitive Verhaltenstherapie, Systemisches Coaching, körperorientierte Elemente und optional Human Design.",
    },
  ] satisfies Item[],
};

export const languages = {
  eyebrow: "SPRACHEN",
  text: "Ich arbeite auf Deutsch und Englisch. Alle Sitzungen, ob Therapie, Coaching oder Diagnostik, sind in beiden Sprachen möglich.",
};
