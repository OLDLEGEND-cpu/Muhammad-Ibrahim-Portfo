import type { Metadata } from "next";
import type { ReactNode } from "react";
import { MotionProvider } from "@/components/animations/MotionPrimitives";
import { SiteShell } from "@/components/layout/SiteShell";
import { getPublicSiteSettings } from "@/lib/data/portfolio-repository";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getPublicSiteSettings();
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: settings.site_title,
      template: "%s | Muhammad Ibrahim",
    },
    description: settings.meta_description,
    openGraph: {
      type: "website",
      locale: "en_US",
      siteName: "Muhammad Ibrahim Portfolio",
      title: settings.site_title,
      description: settings.meta_description,
      images: [
        {
          url: "/images/hero/developer-illustration.jpg",
          width: 1024,
          height: 1024,
          alt: "Muhammad Ibrahim — Web Developer & Digital Experience Creator",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: settings.site_title,
      description: settings.meta_description,
    },
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  const settings = await getPublicSiteSettings();

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700&family=Playfair+Display:wght@500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-[#F5F1E8] text-[#292B27] antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-full focus:bg-[#343B2F] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#FBF8F1]"
        >
          Skip to main content
        </a>
        <MotionProvider>
          <SiteShell settings={settings}>{children}</SiteShell>
        </MotionProvider>
      </body>
    </html>
  );
}
