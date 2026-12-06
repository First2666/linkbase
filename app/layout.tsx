import type { Metadata } from "next";
import { Archivo, Geist, Geist_Mono } from "next/font/google";

import "./globals.css";

const archivoDisplay = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  weight: ["700", "800", "900"],
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Linkbase — One link for everything you make.",
  description:
    "Put your videos, shop, socials and latest drop behind one short link — and update it in seconds, from anywhere.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${archivoDisplay.variable} ${geistSans.variable} ${geistMono.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full flex flex-col bg-surface-page font-sans text-ink">
        {children}
      </body>
    </html>
  );
}
