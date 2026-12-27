import type { ReactNode } from "react";
import { AtelierNordProvider } from "@/components/demos/atelier-nord/AtelierNordContext";
import { AtelierNordShell } from "@/components/demos/atelier-nord/AtelierNordShell";

export default function AtelierNordLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <>
      <link
        href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,400..700;1,9..40,400..600&display=swap"
        rel="stylesheet"
      />
      <AtelierNordProvider>
        <AtelierNordShell>{children}</AtelierNordShell>
      </AtelierNordProvider>
    </>
  );
}
