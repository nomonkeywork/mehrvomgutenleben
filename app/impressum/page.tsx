import type { Metadata } from "next";
import LegalText from "@/components/ui/LegalText";
import { impressum } from "@/lib/content/legal";

export const metadata: Metadata = { title: "Impressum", robots: { index: false } };

export default function Impressum() {
  return <LegalText title="Impressum" lines={impressum} />;
}
