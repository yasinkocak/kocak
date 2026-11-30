import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Space_Grotesk } from "next/font/google";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  // Keeps glyphs such as ∞ and → falling back to the same system fonts as the design.
  adjustFontFallback: false,
});

const jetBrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  // Keeps glyphs such as ∞ and → falling back to the same system fonts as the design.
  adjustFontFallback: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "kocak.io — layer 01 / ∞",
  description: "kocak.io // archive node. Peer through the portal.",
};

export const viewport: Viewport = {
  themeColor: "#08080a",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${jetBrainsMono.variable}`}>
      <body className="relative flex h-dvh w-screen flex-col justify-between overflow-hidden bg-[#08080a] p-4 sm:p-10 md:p-12 short:p-4">
        {children}
      </body>
    </html>
  );
}
