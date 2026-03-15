import type { Metadata } from "next";
import { Noto_Sans_JP } from "next/font/google";
import "./globals.css";

const notoSansJP = Noto_Sans_JP({
  variable: "--font-noto-sans-jp",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "三河SaaS | 製造業DX特化 フリーランスエンジニア",
  description:
    "愛知県安城市拠点。AI導入・業務自動化・DXコンサルティングで、製造業の現場を変える。",
  openGraph: {
    locale: "ja_JP",
    title: "三河SaaS | 製造業DX特化 フリーランスエンジニア",
    description:
      "愛知県安城市拠点。AI導入・業務自動化・DXコンサルティングで、製造業の現場を変える。",
    type: "website",
  },
};

/** JSON-LD structured data — hardcoded constants only, no user input */
const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      name: "三河SaaS",
      jobTitle: "製造業DX特化 フリーランスエンジニア",
      address: {
        "@type": "PostalAddress",
        addressLocality: "安城市",
        addressRegion: "愛知県",
        addressCountry: "JP",
      },
      knowsAbout: [
        "製造業DX",
        "AI導入",
        "業務自動化",
        "DXコンサルティング",
        "Python",
        "TypeScript",
        "Next.js",
        "FastAPI",
        "Supabase",
      ],
    },
    {
      "@type": "ProfessionalService",
      name: "三河SaaS DXコンサルティング",
      description:
        "製造業向けのAI導入・業務自動化・DXコンサルティングサービス。愛知県安城市拠点のフリーランスエンジニアが、現場の課題を解決します。",
      areaServed: "愛知県",
      serviceType: [
        "AI導入支援",
        "業務自動化",
        "DXコンサルティング",
        "Webシステム開発",
        "データ分析",
      ],
    },
  ],
};

/**
 * Root layout for the DX portfolio site.
 * Sets Noto Sans JP font, Japanese metadata, and JSON-LD structured data.
 */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja" className={notoSansJP.variable}>
      <head>
        {/* SAFE: dangerouslySetInnerHTML used with hardcoded constant only — no user input */}
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
