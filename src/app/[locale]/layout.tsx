import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import { Noto_Serif_JP, Noto_Sans_JP } from "next/font/google";
import "../globals.css";
import { Navigation } from "@/components/Navigation";

const notoSerifJP = Noto_Serif_JP({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-serif",
  display: "swap",
});

const notoSansJP = Noto_Sans_JP({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "灯環 TOWA — The Eternal Ring of Light",
  description:
    "日本に、まだ世界が知らない光がある。AIと観光で日本をリブランディングする一般社団法人 灯環。",
  openGraph: {
    title: "灯環 TOWA",
    description: "Japan, Re-lit. Forever.",
    locale: "ja_JP",
  },
};

export function generateStaticParams() {
  return [{ locale: "ja" }, { locale: "en" }];
}

export default async function LocaleLayout({
  children,
  params: { locale },
}: {
  children: React.ReactNode;
  params: { locale: string };
}) {
  setRequestLocale(locale);
  const messages = await getMessages();

  return (
    <html lang={locale} className={`${notoSerifJP.variable} ${notoSansJP.variable}`}>
      <body className="bg-towa-white text-towa-ink antialiased">
        <NextIntlClientProvider messages={messages}>
          <Navigation locale={locale} />
          <main>{children}</main>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
