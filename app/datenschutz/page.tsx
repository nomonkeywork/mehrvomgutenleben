import type { Metadata } from "next";
import LegalText from "@/components/ui/LegalText";
import { datenschutz } from "@/lib/content/legal";

export const metadata: Metadata = { title: "Datenschutzerklärung", robots: { index: false } };

export default function Datenschutz() {
  return <LegalText title="Datenschutzerklärung" lines={datenschutz} />;
}
