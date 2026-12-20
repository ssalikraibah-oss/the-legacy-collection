import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import { countryOptions } from "@/data/countries";
import { currencyOptions } from "@/data/currencies";
import { GlobalProvider } from "@/components/GlobalProvider";
import { GlobalHeader } from "@/components/GlobalHeader";
import { GlobalFooter } from "@/components/GlobalFooter";
import "./globals.css";
import "./studio.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "The Legacy Collection",
  description:
    "International creative agency for strategy, identity, digital experiences and campaigns.",
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const messages = await getMessages();

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full">
        <NextIntlClientProvider messages={messages} locale="en">
          <GlobalProvider
            countryOptions={countryOptions}
            currencyOptions={currencyOptions}
          >
            <GlobalHeader />
            {children}
            <GlobalFooter />
          </GlobalProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
