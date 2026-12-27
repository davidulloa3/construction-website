import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Orange County Remodeling Estimates",
  description:
    "Contact Ulloa Construction in Anaheim, CA. Get a free estimate for your Orange County remodeling project: kitchen, bathroom, interior, or room addition. CSLB Lic. #1144906. Call (714) 487-1860.",
  alternates: {
    canonical: "https://www.ulloa-construction.com/contact",
  },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
