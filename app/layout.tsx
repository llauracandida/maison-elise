
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "MAISON ÉLISE | Vista sua identidade",
    template: "%s | MAISON ÉLISE",
  },
  description:
    "Descubra a MAISON ÉLISE. Moda contemporânea, personalidade e expressão em uma experiência digital exclusiva.",
  keywords: [
    "Maison Élise",
    "moda contemporânea",
    "fashion",
    "roupas",
    "acessórios",
    "Élora Digital Studio",
  ],
  authors: [{ name: "ÉLORA Digital Studio" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        {children}
      </body>
    </html>
  );
}
