import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/ui/WhatsAppButton";
import StickyMobileCTA from "@/components/ui/StickyMobileCTA";

export const metadata: Metadata = {
  title: "VRP Equipments Private Limited | USA Air Compressors Distributor — Pune, India",
  description:
    "Authorized distributors of USA Air Compressors in Pune. Screw, piston, and oil-free compressors for industrial applications. Trusted by factories across Maharashtra.",
  keywords:
    "air compressors pune, screw compressor, oil-free compressor, industrial compressor india, USA air compressors distributor maharashtra",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=IBM+Plex+Sans:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-body antialiased bg-surface-100" style={{ fontFamily: "var(--font-ibm-plex)" }}>
        <Navbar />
        <main>{children}</main>
        <Footer />
        <WhatsAppButton />
        <StickyMobileCTA />
      </body>
    </html>
  );
}
