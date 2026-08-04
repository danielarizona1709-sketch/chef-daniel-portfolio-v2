import type { Metadata } from "next";
import "./globals.css";

import Navbar from "@/components/layout/Navbar";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

export const metadata: Metadata = {
  title: {
    default: "Chef Daniel | Professional Chef",
    template: "%s | Chef Daniel",
  },

  description:
    "Professional Chef in Lagos specializing in Nigerian, Continental, Seafood, Grills, Private Dining, Events and Luxury Catering.",

  keywords: [
    "Chef Daniel",
    "Professional Chef",
    "Private Chef",
    "Nigerian Chef",
    "Continental Cuisine",
    "Seafood",
    "Luxury Catering",
    "Wedding Catering",
    "Corporate Catering",
    "Ajah Chef",
    "Lagos Chef",
    "Chef Nigeria",
  ],

  authors: [
    {
      name: "Chef Daniel",
    },
  ],

  creator: "Chef Daniel",

  metadataBase: new URL("https://chef-daniel-portfolio-v2.vercel.app"),

  openGraph: {
    title: "Chef Daniel | Professional Chef",
    description:
      "Professional Chef specializing in Nigerian & Continental Cuisine.",

    url: "https://chef-daniel-portfolio-v2.vercel.app",

    siteName: "Chef Daniel",

    locale: "en_US",

    type: "website",
  },

  twitter: {
    card: "summary_large_image",

    title: "Chef Daniel",

    description:
      "Professional Chef | Nigerian & Continental Cuisine",
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-black text-white">
        <Navbar />
        {children}
        <FloatingWhatsApp />
      </body>
    </html>
  );
}