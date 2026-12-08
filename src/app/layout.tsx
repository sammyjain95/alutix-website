import type { Metadata } from "next";
import { Archivo, Instrument_Serif, Inter } from "next/font/google";
import "./globals.css";
import "@/components/alutix/alutix.css";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800", "900"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-serif-it",
  subsets: ["latin"],
  weight: ["400"],
  style: ["italic", "normal"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.alutix.com"),
  title: "Alutix Insulations — Aluminium Air Bubble Insulation, India",
  description:
    "Alutix manufactures aluminium air-bubble thermal reflective insulation in India — up to 97% radiant reflectivity for warehouses, poultry sheds, homes, transport and packaging. ISO 9001 certified.",
  openGraph: {
    title: "Alutix Insulations — Aluminium Air Bubble Insulation, India",
    description:
      "Alutix thermal reflective insulation bounces up to 97% of radiant heat away from metal roofs and buildings, blocks moisture, and installs in hours. ISO 9001 certified.",
    url: "https://www.alutix.com",
    siteName: "Alutix Insulations",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Alutix Insulations — Aluminium Air Bubble Insulation, India",
    description:
      "Alutix thermal reflective insulation bounces up to 97% of radiant heat away from metal roofs and buildings. ISO 9001 certified.",
  },
  icons: {
    icon: "/alutix/brand/logo.png",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      name: "Alutix Insulations",
      url: "https://www.alutix.com",
      telephone: "+91-8448583060",
      address: {
        "@type": "PostalAddress",
        streetAddress:
          "No.2, II Floor, Shahzada Bagh, Opp. Metro Pillar 187–188",
        addressLocality: "New Delhi",
        postalCode: "110035",
        addressCountry: "IN",
      },
      contactPoint: [
        {
          "@type": "ContactPoint",
          telephone: "+91-8448583060",
          contactType: "sales",
          areaServed: "IN",
        },
        {
          "@type": "ContactPoint",
          telephone: "+91-9899895603",
          contactType: "sales",
          areaServed: "IN",
        },
      ],
      location: [
        {
          "@type": "Place",
          name: "Alutix Insulations — Raipur plant",
          address: { "@type": "PostalAddress", addressLocality: "Raipur", addressRegion: "Chhattisgarh", addressCountry: "IN" },
        },
        {
          "@type": "Place",
          name: "Alutix Insulations — Bhiwadi plant",
          address: { "@type": "PostalAddress", addressLocality: "Bhiwadi", addressRegion: "Rajasthan", addressCountry: "IN" },
        },
      ],
    },
    {
      "@type": "WebSite",
      name: "Alutix Insulations",
      url: "https://www.alutix.com",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${archivo.variable} ${inter.variable} ${instrumentSerif.variable} antialiased`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
