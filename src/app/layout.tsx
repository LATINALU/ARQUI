import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "ARQUI | Arquitectura de Software Empresarial",
  description: "Diseñamos sistemas escalables, mantenibles y robustos con clean architecture, microservicios y cloud-native technologies. Enterprise software architecture.",
  keywords: [
    "arquitectura de software",
    "clean architecture",
    "microservicios",
    "DDD",
    "domain driven design",
    "enterprise architecture",
    "cloud native",
    "software design",
    "system design",
  ],
  authors: [{ name: "ARQUI Team" }],
  openGraph: {
    title: "ARQUI | Arquitectura de Software Empresarial",
    description: "Diseñamos sistemas escalables, mantenibles y robustos con clean architecture, microservicios y cloud-native technologies.",
    type: "website",
    locale: "es_ES",
    siteName: "ARQUI",
  },
  twitter: {
    card: "summary_large_image",
    title: "ARQUI | Arquitectura de Software Empresarial",
    description: "Diseñamos sistemas escalables, mantenibles y robustos con clean architecture y cloud-native technologies.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="dark">
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
      </head>
      <body className={`${inter.variable} ${jetbrainsMono.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
