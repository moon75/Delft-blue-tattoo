import type { Metadata } from "next";
import { Catamaran, Cormorant } from "next/font/google";
import "./globals.css";

const catamaran = Catamaran({
  subsets: ["latin"],
  weight: ["600"],
  variable: "--font-catamaran",
  display: "swap",
});

const cormorant = Cormorant({
  subsets: ["latin"],
  weight: ["600"],
  variable: "--font-cormorant",
  display: "swap",
});

export const metadata: Metadata = {
  // Absolute base for the share-preview image (app/opengraph-image.jpg).
  metadataBase: new URL("https://delft-blue.vercel.app"),
  title: "Delft Blue Tattoo",
  description: "Tattoo studio in Delft",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${catamaran.variable} ${cormorant.variable}`}>
      <body className="min-h-screen flex flex-col font-sans bg-bone text-ink">{children}</body>
    </html>
  );
}
