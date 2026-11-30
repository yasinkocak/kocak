import type { Metadata } from "next";
import Backdrop from "@/components/Backdrop";
import GrainCanvas from "@/components/GrainCanvas";
import HudFooter from "@/components/HudFooter";
import HudHeader from "@/components/HudHeader";
import Stage from "@/components/Stage";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "kocak.io",
    title: "kocak.io — layer 01 / ∞",
    description: "kocak.io // archive node. Peer through the portal.",
    locale: "en_US",
  },
  twitter: { card: "summary_large_image" },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "kocak.io",
  alternateName: "Kocak",
  url: `${SITE_URL}/`,
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <Backdrop />
      <GrainCanvas />
      <div className="screen-vignette" aria-hidden />
      <div className="anamorphic-line" aria-hidden />
      <HudHeader />
      <Stage />
      <HudFooter />
    </>
  );
}
