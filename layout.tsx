import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "@fontsource-variable/newsreader";
import "@fontsource-variable/newsreader/wght-italic.css";
import "@fontsource-variable/public-sans";
import "./globals.css";
import { config } from "@/lib/config";

const title = "Mohamed Abdalla Sall | Candidat 2026-2027, Lycée Galandou Diouf";
const description = "Candidat indépendant à la présidence du Gouvernement scolaire du Lycée Galandou Diouf. Une vision. Des engagements. Des réalisations.";

export const metadata: Metadata = {
  metadataBase: config.siteUrl ? new URL(config.siteUrl) : undefined,
  title,
  description,
  openGraph: { title, description, type: "website", locale: "fr_SN", images: [config.portrait] },
};
export const viewport: Viewport = { themeColor: "#0b2149" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="fr"><body>{children}</body></html>;
}
