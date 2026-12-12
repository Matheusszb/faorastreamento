import type { Metadata } from "next";
import { Inter, Sora } from "next/font/google";
import { company, plans } from "@/lib/config";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});
const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  display: "swap",
});
const title = `FAO Rastreamento Veicular | Rastreador GPS a partir de R$ ${plans[0].price}`;
const description = `Proteja sua moto, carro ou caminhão com a FAO Rastreamento. Monitoramento 24h, localização via GPS, planos a partir de R$ ${plans[0].price} e instalação grátis.`;

export const metadata: Metadata = {
  title,
  description,
  ...(company.siteUrl
    ? { metadataBase: new URL(company.siteUrl), alternates: { canonical: "/" } }
    : {}),
  openGraph: {
    title,
    description,
    type: "website",
    locale: "pt_BR",
    siteName: company.name,
  },
  twitter: { card: "summary_large_image", title, description },
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION || undefined,
    other: process.env.BING_SITE_VERIFICATION
      ? { "msvalidate.01": process.env.BING_SITE_VERIFICATION }
      : {},
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body className={`${inter.variable} ${sora.variable}`}>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{if(localStorage.getItem('fao-theme')==='light')document.documentElement.dataset.theme='light'}catch{}})()`,
          }}
        />
        {children}
      </body>
    </html>
  );
}
