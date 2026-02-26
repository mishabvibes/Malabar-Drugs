import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "Malabar Drugs | Trusted Pharmaceutical Wholesale Distributor in Mannarkkad",
  description: "Malabar Drugs is a leading pharmaceutical wholesale distributor based in Mannarkkad, Palakkad. We supply genuine company-sourced medicines to pharmacies and hospitals with competitive pricing and fast local delivery.",
  keywords: "Pharmaceutical wholesale in Mannarkkad, Medical distributor in Palakkad, Wholesale medicine supplier near Govt Taluk Hospital, Cipla distributor in Mannarkkad, Lupin wholesale Palakkad, Malabar Drugs",
  openGraph: {
    title: "Malabar Drugs | Trusted Pharmaceutical Wholesale Distributor",
    description: "Your reliable partner for genuine company-sourced medicines in Palakkad District. Fast local delivery and competitive wholesale pricing.",
    url: "https://malabardrugs.com", // Replace with real domain when available
    siteName: "Malabar Drugs",
    locale: "en_IN",
    type: "website",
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
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "MedicalOrganization",
              "name": "Malabar Drugs",
              "description": "Pharmaceutical Wholesale Distributor",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "13/667 First Floor, Near Govt Taluk Hospital",
                "addressLocality": "Mannarkkad (PO), Palakkad",
                "postalCode": "678582",
                "addressCountry": "IN"
              },
              "areaServed": "Palakkad District",
              "priceRange": "$$"
            })
          }}
        />
      </head>
      <body className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-grow">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
