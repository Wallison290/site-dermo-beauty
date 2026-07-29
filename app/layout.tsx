import type { Metadata } from "next";
import "./globals.css";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  "https://dermo-beauty-estetica.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Dermo Beauty Estética | Estética avançada em Goiânia",
    template: "%s | Dermo Beauty Estética",
  },
  description:
    "Clínica de estética no Setor Oeste, em Goiânia. Tratamentos faciais e corporais com atendimento personalizado, naturalidade e tecnologia com propósito. Agende sua avaliação.",
  keywords: [
    "clínica de estética em Goiânia",
    "harmonização facial Goiânia",
    "tratamento corporal Goiânia",
    "estética Setor Oeste",
    "Dermo Beauty Estética",
    "Ana Parice",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "/",
    siteName: "Dermo Beauty Estética",
    title: "Dermo Beauty Estética | Estética avançada em Goiânia",
    description:
      "Cuidado personalizado, escuta atenta e tecnologia com propósito para realçar sua beleza com naturalidade.",
    images: [
      {
        url: "/assets/images/ana-parice-hero.png",
        width: 463,
        height: 621,
        alt: "Ana Parice — Dermo Beauty Estética",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Dermo Beauty Estética",
    description:
      "Estética, saúde e propósito no Setor Oeste, em Goiânia.",
    images: ["/assets/images/ana-parice-hero.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
  other: {
    "codex-preview": "development",
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
