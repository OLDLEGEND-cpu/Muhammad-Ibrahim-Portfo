import type { Metadata } from "next";
import { AtelierNordHomeClient } from "@/components/demos/atelier-nord/AtelierNordHomeClient";

export const metadata: Metadata = {
  title: "Atelier Nord — Luxury Scandinavian Furniture",
  description:
    "Editorial Scandinavian furniture concept storefront designed and built by Muhammad Ibrahim.",
};

export default function AtelierNordDemoPage() {
  return <AtelierNordHomeClient />;
}
