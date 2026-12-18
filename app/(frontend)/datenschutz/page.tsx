import type { Metadata } from "next";
import LegalText from "@/components/ui/LegalText";
import { getContent } from "@/cms/content";

export const metadata: Metadata = { title: "Datenschutzerklärung", robots: { index: false } };

export default async function Datenschutz() {
  const { datenschutz } = await getContent("rechtliches");
  return <LegalText title="Datenschutzerklärung" lines={datenschutz} />;
}
