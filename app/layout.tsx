// app/layout.tsx
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import ConvexClientProvider from "@/components/ConvexClientProvider";
import { fetchQuery } from "convex/nextjs";
import { api } from "@/convex/_generated/api";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: {
    template: "%s | One Detail At A Time San Antonio",
    default: "One Detail At A Time | Premier Auto Detailing San Antonio",
  },
  description:
    "Professional auto detailing, ceramic coating, paint correction, and PPF in San Antonio. IDA Certified. Mobile service available.",
  metadataBase: new URL("https://odaat1.com"),
  openGraph: {
    title: "One Detail At A Time | Premier Auto Detailing San Antonio",
    description:
      "Expert detailing, ceramic coatings, paint correction, and protection. Serving San Antonio, Stone Oak, Alamo Heights.",
    url: "https://odaat1.com",
    images: [{ url: "https://odaat1.com/og-image.png" }],
    siteName: "One Detail At A Time",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "One Detail At A Time",
    description: "Premier Auto Detailing in San Antonio.",
    images: ["https://odaat1.com/og-image.png"],
  },
};

export async function generateMetadata({ params }: { params: { service: string; cluster: string } }) {
  const cluster = await fetchQuery(api.clusterPages.getByPillarAndSlug, { pillarSlug: params.service, slug: params.cluster });
  if (!cluster) return {};
  return {
    title: cluster.title,
    description: cluster.metaDescription,
    alternates: { canonical: `https://odaat1.com/services/${params.service}/${params.cluster}` }
  };


  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "AutoRepair",
    "name": "One Detail At A Time LLC",
    "image": "https://odaat1.com/logo.png",
    "telephone": "(726) 207-1007",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "11692 Bricken Circle",
      "addressLocality": "San Antonio",
      "addressRegion": "TX",
      "postalCode": "78233",
      "addressCountry": "US",
    },
    "geo": { "@type": "GeoCoordinates", "latitude": 29.6199, "longitude": -98.4738 },
    "areaServed": ["San Antonio", "Stone Oak", "Alamo Heights", "Dominion"],
    "openingHoursSpecification": [
      { "@type": "OpeningHoursSpecification", "dayOfWeek": "Monday", "opens": "00:00", "closes": "00:00" },
      { "@type": "OpeningHoursSpecification", "dayOfWeek": ["Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"], "opens": "07:00", "closes": "22:00" }
    ],
    "priceRange": "$$",
  };

  /**
   * The root layout component for the application.
   * It sets up the HTML document with the dark theme,
   * and wraps the children with the ConvexClientProvider.
   *
   * @param {object} props - The props object.
   * @param {React.Node} props.children - The children to be rendered.
   * @returns {React.ReactElement} The rendered HTML element.
   */
  export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
      <html lang="en" className="dark">
        <body className={`${inter.className} bg-slate-950 text-slate-200 antialiased`}>
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
          <ConvexClientProvider>{children}</ConvexClientProvider>
        </body>
      </html>
    );
  }