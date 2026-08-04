import type { Metadata } from "next";
import "./globals.css";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

export const metadata: Metadata = {
  title: "Chef Daniel | Professional Chef",
  description:
    "Professional Chef specializing in Nigerian & Continental Cuisine.",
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

        <main>{children}</main>

        <Footer />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}