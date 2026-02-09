import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: `${siteConfig.name} – Modern Hotel Property Management System`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [
    "hotel management",
    "property management system",
    "PMS",
    "hotel software",
    "reservation system",
    "front desk",
    "hotel operations",
    "cloud PMS",
    "hospitality software",
    "hotel booking",
    "revenue management",
    "housekeeping management",
  ],
  authors: [{ name: "HotelPMS Team" }],
  creator: "HotelPMS",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.url,
    title: `${siteConfig.name} – Modern Hotel Property Management System`,
    description: siteConfig.description,
    siteName: siteConfig.name,
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} – Modern Hotel Property Management System`,
    description: siteConfig.description,
    creator: "@hotelpms",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="min-h-screen flex flex-col">
        {children}
      </body>
    </html>
  );
}

