import type { Metadata } from "next";
import { getTenantContext } from "@/lib/tenant";
import { NicheProvider } from "@/components/NicheContext";
import { PlaybookUrgencyToast } from "@/components/PlaybookUrgencyToast";
import "./globals.css";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const { current, siteData } = await getTenantContext();
  const title = `${siteData.brandName} — ${current.heroHeadline}`;
  return {
    metadataBase: new URL(current.url),
    title,
    description: siteData.tagline,
    icons: {
      icon: `/images/logos/${current.slug}.png`,
      apple: `/images/logos/${current.slug}.png`,
    },
    keywords: [
      siteData.brandName,
      siteData.niche,
      `${siteData.niche} ideas`,
      `best ${siteData.niche.toLowerCase()}`,
      "Amazon curated finds",
      "KinFinds",
    ],
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    openGraph: {
      type: "website",
      siteName: siteData.brandName,
      url: current.url,
      title,
      description: siteData.tagline,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: siteData.tagline,
    },
    ...(current.pinterestVerify
      ? {
          verification: {
            other: {
              "p:domain_verify": current.pinterestVerify,
            },
          },
        }
      : {}),
  };
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const tenant = await getTenantContext();
  const { current, siteData } = tenant;

  const itemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `${siteData.brandName} — ${siteData.niche}`,
    description: siteData.tagline,
    numberOfItems: siteData.products.length,
    itemListElement: siteData.products.map((p, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: p.title,
      url: `${current.url}/products/${p.slug || p.asin}`,
    })),
  };

  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteData.brandName,
    url: current.url,
    description: siteData.tagline,
    publisher: {
      "@type": "Organization",
      name: siteData.brandName,
      url: current.url,
      sameAs: [
        "https://kinfinds.com",
        ...(siteData.pinterestUrl ? [siteData.pinterestUrl] : []),
      ],
    },
  };

  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,600..800;1,9..144,600..700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
        />
      </head>
      <body
        style={{ backgroundColor: current.theme.pageBg }}
        className="text-stone-900 antialiased min-h-screen"
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
        <NicheProvider value={tenant}>
          {children}
          <PlaybookUrgencyToast ebook={siteData.ebook} />
        </NicheProvider>
      </body>
    </html>
  );
}
