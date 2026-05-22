import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  weight: ["400", "500", "600"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    template: "%s — PraticaMente | Studio Commercialista",
    default: "PraticaMente | Studio Commercialista",
  },
  description:
    "Studio commercialista a Firenze. Dichiarazioni, partita IVA, consulenza fiscale. Tutto seguito di persona, senza giri di parole.",
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://praticamente.it"
  ),
  openGraph: {
    siteName: "PraticaMente",
    locale: "it_IT",
    type: "website",
  },
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="it"
      className={`${fraunces.variable} ${inter.variable} h-full`}
    >
      <body className="min-h-full flex flex-col antialiased">{children}</body>
    </html>
  );
}
