"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import type { PublicSiteSettings } from "@/types/database";
import { ScrollProgress } from "../animations/ScrollProgress";
import { FloatingWhatsAppButton } from "../ui/FloatingWhatsAppButton";
import { Footer } from "./Footer";
import { Navbar } from "../navigation/Navbar";

export function SiteShell({
  children,
  settings,
}: {
  children: ReactNode;
  settings: PublicSiteSettings;
}) {
  const pathname = usePathname();
  const isStandalone =
    pathname?.startsWith("/admin") || pathname?.startsWith("/demos");

  return (
    <div className="flex min-h-screen flex-col">
      {!isStandalone && <ScrollProgress />}
      <Navbar />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      {!isStandalone && <Footer settings={settings} />}
      {!isStandalone && <FloatingWhatsAppButton />}
    </div>
  );
}
