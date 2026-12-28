import { ArrowUpRight, ShieldCheck } from "lucide-react";
import Testimonials from "@/components/Testimonials";
import {
  Approach,
  HomeNeeds,
  Process,
} from "@/components/HomeSections";
import { googleProfile } from "@/components/SearchContext";
import Image from "next/image";
import Link from "next/link";
import { Areas, Directory, Questions } from "@/components/Design";
import LeadCaptureForm from "@/components/LeadCaptureForm";
import ProjectHero from "@/components/ProjectHero";
import RemodelStory from "@/components/RemodelStory";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    absolute:
      "Orange County General Contractor & Home Remodeling | Ulloa Construction",
  },
  description:
    "Plan a kitchen, bathroom, full-home remodel or ADU with Ulloa Construction in Anaheim. Explore Orange County projects and request a free estimate.",
  alternates: { canonical: "/" },
};
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["Organization", "LocalBusiness", "GeneralContractor"],
      "@id": "https://www.ulloa-construction.com/#business",
      name: "Ulloa Construction",
      description:
        "Licensed general contractor serving Anaheim and Orange County, CA. Specializing in kitchen remodeling, bathroom remodeling, interior remodeling, and room additions/ADUs. CSLB Lic. #1144906.",
      url: "https://www.ulloa-construction.com",
      telephone: "+1-714-487-1860",
      email: "info@ulloa-construction.com",

      image: "https://www.ulloa-construction.com/images/gallery-2.jpg",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Anaheim",
        addressRegion: "CA",
        addressCountry: "US",
      },
      hasCredential: {
        "@type": "EducationalOccupationalCredential",
        credentialCategory: "CSLB License",
        identifier: "1144906",
      },
      areaServed: [
        { "@type": "City", name: "Aliso Viejo" },
        { "@type": "City", name: "Anaheim" },
        { "@type": "City", name: "Brea" },
        { "@type": "City", name: "Buena Park" },
        { "@type": "City", name: "Costa Mesa" },
        { "@type": "City", name: "Cypress" },
        { "@type": "City", name: "Dana Point" },
        { "@type": "City", name: "Fountain Valley" },
        { "@type": "City", name: "Fullerton" },
        { "@type": "City", name: "Garden Grove" },
        { "@type": "City", name: "Huntington Beach" },
        { "@type": "City", name: "Irvine" },
        { "@type": "City", name: "La Habra" },
        { "@type": "City", name: "La Palma" },
        { "@type": "City", name: "Laguna Beach" },
        { "@type": "City", name: "Laguna Hills" },
        { "@type": "City", name: "Laguna Niguel" },
        { "@type": "City", name: "Laguna Woods" },
        { "@type": "City", name: "Lake Forest" },
        { "@type": "City", name: "Los Alamitos" },
        { "@type": "City", name: "Mission Viejo" },
        { "@type": "City", name: "Newport Beach" },
        { "@type": "City", name: "Orange" },
        { "@type": "City", name: "Placentia" },
        { "@type": "City", name: "Rancho Santa Margarita" },
        { "@type": "City", name: "San Clemente" },
        { "@type": "City", name: "San Juan Capistrano" },
        { "@type": "City", name: "Santa Ana" },
        { "@type": "City", name: "Seal Beach" },
        { "@type": "City", name: "Stanton" },
        { "@type": "City", name: "Tustin" },
        { "@type": "City", name: "Villa Park" },
        { "@type": "City", name: "Westminster" },
        { "@type": "City", name: "Yorba Linda" },
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Remodeling Services",
        itemListElement: [
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Kitchen Remodeling",
              areaServed: "Orange County, CA",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Bathroom Renovation",
              areaServed: "Orange County, CA",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Interior Remodeling",
              areaServed: "Orange County, CA",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Room Additions & ADUs",
              areaServed: "Orange County, CA",
            },
          },
        ],
      },
      sameAs: [googleProfile],
    },
  ],
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <div className="design">
        <ProjectHero />
        <RemodelStory />
        <div className="home-license">
          <strong>
            <ShieldCheck size={20} strokeWidth={1.6} aria-hidden />
            Licensed General Contractor
          </strong>
          <p>Based in Anaheim. Serving Orange County.</p>
          <p>CSLB #1144906 · Class B</p>
          <a href="https://www.cslb.ca.gov/OnlineServices/CheckLicenseII/LicenseDetail.aspx?LicNum=1144906">
            Verify contractor license
          </a>
        </div>
        <Directory />
        <HomeNeeds />
        <section className="spread wrap" id="projects">
          <figure>
            <Image
              src="/images/gallery-10.jpg"
              alt="Geometric trim on a living room feature wall above a wood floor"
              fill
              sizes="(max-width:760px) 90vw, 46vw"
            />
          </figure>
          <div>
            <p className="kicker">Featured project · Yorba Linda</p>
            <h2>A living room accent wall</h2>
            <p>
              The television sits within a field of diagonal trim. Painting the
              molding and wall in one tone lets the shadows define the pattern,
              while recessed lights pick up the texture after sunset.
            </p>
            <Link className="line" href="/projects#yorba-linda-interior">
              Explore our projects <ArrowUpRight className="link-arrow" strokeWidth={1.6} aria-hidden />
            </Link>
          </div>
        </section>
        <Process />
        <Approach />
        <Testimonials />
        <Areas
          cities={jsonLd["@graph"][0].areaServed
            .slice(1, 9)
            .map(({ name }) => ({
              name,
              href: "/locations/" + name.toLowerCase().replaceAll(" ", "-"),
            }))}
        />
        <Questions
          items={[
            [
              "Where do I start with a remodel?",
              "Share your city, the rooms you want to change and what is difficult about the current layout. A rough budget and a few photos can help guide the first conversation.",
            ],
            [
              "What affects the cost of a kitchen remodel?",
              "Keeping plumbing and appliances in place can simplify the work. A new layout, structural changes, custom cabinetry and stone selections can add to the scope. Ask for a written estimate that separates allowances from fixed costs.",
            ],
            [
              "How do I check the contractor license?",
              "Look up Ulloa Construction under license 1144906 with the California Contractors State License Board. Ask for current insurance documents before work starts.",
            ],
          ]}
        />
        <section id="estimate" className="inquiry spread wrap">
          <div>
            <p className="kicker">Free estimate</p>
            <h2>Tell us about your home</h2>
            <p>
              Share your plans and we’ll follow up to discuss a consultation.
            </p>
            <a className="line" href="tel:+17144871860">
              (714) 487-1860
            </a>
          </div>
          <LeadCaptureForm />
        </section>
      </div>
    </>
  );
}
