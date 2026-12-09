import type { Metadata } from "next";
import { Archivo, IBM_Plex_Mono, Instrument_Serif, Inter } from "next/font/google";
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

const plexMono = IBM_Plex_Mono({
  variable: "--font-mono-tech",
  subsets: ["latin"],
  weight: ["500", "600"],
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
  keywords: [
    "aluminium air bubble insulation",
    "thermal reflective insulation",
    "metal building insulation",
    "poultry shed insulation",
    "roof insulation India",
    "Alutix Victor",
  ],
  authors: [{ name: "Alutix Insulations" }],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://www.alutix.com/",
    siteName: "Alutix Insulations",
    title: "Alutix Insulations — Reflect the heat. Keep the cool. Cut the bill.",
    description:
      "Aluminium air-bubble reflective insulation made in India — up to 97% radiant reflectivity for warehouses, poultry sheds, homes, transport and packaging.",
    images: [
      {
        url: "/alutix/applications/shed.jpg",
        width: 1040,
        height: 780,
        alt: "Insulated metal building shed with reflective foil roofing",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Alutix Insulations — Aluminium Air Bubble Insulation, India",
    description:
      "Reflect up to 97% of radiant heat. For warehouses, poultry sheds, homes, transport and packaging — made in India.",
    images: ["/alutix/applications/shed.jpg"],
  },
  icons: {
    icon: "/alutix/brand/logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${archivo.variable} ${inter.variable} ${plexMono.variable} ${instrumentSerif.variable} antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('alutix-theme');if(!t){t=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}document.documentElement.dataset.alxTheme=t}catch(e){}})()`,
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
