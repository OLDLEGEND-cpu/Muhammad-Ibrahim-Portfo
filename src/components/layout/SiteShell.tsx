"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import type { PublicSiteSettings } from "@/types/database";
import { ScrollProgress } from "../animations/ScrollProgress";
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
  const isAdmin = pathname?.startsWith("/admin");

  return (
    <div className="flex min-h-screen flex-col">
      {!isAdmin && <ScrollProgress />}
      <Navbar />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      {!isAdmin && <Footer settings={settings} />}
    </div>
  );
}
