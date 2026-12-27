import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import "./design.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import StickyMobileBar from "@/components/StickyMobileBar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.ulloa-construction.com"),
  title: {
    default:
      "Ulloa Construction | Anaheim & Orange County Remodeling Contractor",
    template: "%s | Ulloa Construction - Orange County Remodeling",
  },
  description:
    "Ulloa Construction. Professional remodeling contractor in Anaheim and Orange County, CA. Kitchens, bathrooms, interior remodeling, and room additions. CSLB Lic. #1144906. Call (714) 487-1860.",
  verification: {
    google: "KM50ZedxSPc-CqOQn6FSSKes52HZGzhoGIYtkYdU1PA",
  },
  keywords: [
    "construction",
    "contractor",
    "Anaheim",
    "Orange County",
    "remodeling",
    "flooring",
    "kitchen renovation",
    "bathroom remodel",
    "roofing",
    "Southern California",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://www.ulloa-construction.com",
    siteName: "Ulloa Construction",
    title: "Ulloa Construction | Anaheim & Orange County Remodeling Contractor",
    description:
      "Professional remodeling contractor in Orange County. Kitchens, bathrooms, interiors & additions. CSLB Lic. #1144906. Call (714) 487-1860.",
    images: [
      {
        url: "/images/gallery-2.jpg",
        width: 2048,
        height: 995,
        alt: "Ulloa Construction - Anaheim CA Contractor",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ulloa Construction | Anaheim & Orange County Remodeling Contractor",
    description:
      "Professional remodeling contractor in Orange County. Kitchens, bathrooms, interiors & additions. CSLB Lic. #1144906.",
  },
  robots:
    process.env.VERCEL_ENV === "preview"
      ? { index: false, follow: false }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
          },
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
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        {/*
          No Google Fonts preconnects: next/font self-hosts Geist at build time,
          so the browser never fetches from fonts.googleapis.com / fonts.gstatic.com.
          Those hints only opened unused connections and were render-blocking noise.
        */}
        <link rel="icon" href="/favicon.png" type="image/png" />
        <link rel="apple-touch-icon" href="/favicon.png" />
        {/* Google tag (gtag.js) */}
        <script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-4X4EL9NK05"
        ></script>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-4X4EL9NK05');
            `,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col">
        <Navbar />
        <main className="flex-1 pb-14 lg:pb-0">{children}</main>
        <Footer />
        <StickyMobileBar />
      </body>
    </html>
  );
}
