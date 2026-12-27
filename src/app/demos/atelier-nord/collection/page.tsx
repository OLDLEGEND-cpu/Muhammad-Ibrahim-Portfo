import type { Metadata } from "next";
import { CollectionClient } from "@/components/demos/atelier-nord/CollectionClient";

export const metadata: Metadata = {
  title: "Collection | Atelier Nord",
  description: "Browse the complete Atelier Nord Scandinavian furniture collection.",
};

export default function AtelierNordCollectionPage() {
  return <CollectionClient />;
}
