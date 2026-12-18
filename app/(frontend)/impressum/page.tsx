import type { Metadata } from "next";
import LegalText from "@/components/ui/LegalText";
import { getContent } from "@/cms/content";

export const metadata: Metadata = { title: "Impressum", robots: { index: false } };

export default async function Impressum() {
  const { impressum } = await getContent("rechtliches");
  return <LegalText title="Impressum" sections={impressum} />;
}
