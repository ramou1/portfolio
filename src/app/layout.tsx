import "./globals.css";
import type { Metadata } from "next";
import Header from "../components/Header/Header";
import Footer from "../components/Footer/Footer";
import { LoadingProvider } from "../components/Loader";
import Marquee from "../components/Marquee/Marquee";
import React, { Suspense } from "react";
import { dictionary } from "@/i18n/dictionary";
import { LocaleProvider } from "@/i18n/LocaleProvider";
import { getRequestLocale } from "@/i18n/request";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getRequestLocale();
  const t = dictionary[locale];

  return {
    title: t.metaTitle,
    description: t.metaDescription,
  };
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const locale = await getRequestLocale();
  const t = dictionary[locale];

  return (
    <html lang={locale === "en" ? "en" : "pt-BR"}>
      <body>
        <LocaleProvider locale={locale}>
          <LoadingProvider>
            <Suspense fallback={<div>{t.loadingPage}</div>}>
              <Marquee />
              <Header />
              <main className="min-h-screen max-w-7xl mx-auto px-4 py-8 md:px-8">
                {children}
              </main>
              <Footer />
            </Suspense>
          </LoadingProvider>
        </LocaleProvider>
      </body>
    </html>
  );
}
