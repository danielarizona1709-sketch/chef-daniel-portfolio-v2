import type { Metadata } from "next";
import "./globals.css";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

export const metadata: Metadata = {
  metadataBase: new URL("https://chef-daniel-portfolio-v2.vercel.app"),

  title: {
    default: "Chef Daniel | Professional Chef | Nigerian & Continental Cuisine",
    template: "%s | Chef Daniel",
  },

  description:
    "Chef Daniel is a professional chef based in Lagos, Nigeria, specializing in Nigerian cuisine, Continental dishes, seafood, grills, luxury private dining, and premium food experiences.",

  keywords: [
    "Chef Daniel",
    "Professional Chef",
    "Private Chef",
    "Nigerian Chef",
    "Lagos Chef",
    "Ajah Chef",
    "Continental Cuisine",
    "Seafood Chef",
    "Luxury Catering",
    "Event Catering",
    "Food Gallery",
    "Fine Dining",
    "Chef Portfolio",
  ],

  authors: [
    {
      name: "Chef Daniel",
      url: "https://chef-daniel-portfolio-v2.vercel.app",
    },
  ],

  creator: "Chef Daniel",
  publisher: "Chef Daniel",

  alternates: {
    canonical: "/",
  },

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
    title: "Chef Daniel | Professional Chef",
    description:
      "Professional Chef specializing in Nigerian, Continental, Seafood, Grills and Luxury Private Dining.",

    url: "https://chef-daniel-portfolio-v2.vercel.app",

    siteName: "Chef Daniel",

    locale: "en_US",

    type: "website",

    images: [
      {
        url: "/images/seo/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Chef Daniel Portfolio",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title: "Chef Daniel | Professional Chef",

    description:
      "Professional Chef specializing in Nigerian & Continental Cuisine.",

    images: ["/images/seo/og-image.jpg"],
  },

  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
    other: [
      {
        rel: "icon",
        url: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-black text-white antialiased">
        <Navbar />

        <main>{children}</main>

        <Footer />

        <FloatingWhatsApp />
      </body>
    </html>
  );
}