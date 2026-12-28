import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { Credentials, Process } from "@/components/HomeSections";
import { Invitation } from "@/components/Journal";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About Our Anaheim General Contracting Company",
  description:
    "Learn about Ulloa Construction, a licensed Orange County remodeling contractor specializing in kitchens, bathrooms, interior remodeling, and additions. CSLB Lic. #1144906. Honest pricing. Clear communication.",
  alternates: {
    canonical: "https://www.ulloa-construction.com/about",
  },
};

export default function AboutPage() {
  return (
    <div className="design editorial">
      <header className="spread wrap opening">
        <div>
          <p className="kicker">About Ulloa Construction</p>
          <h1>An Anaheim general contractor serving Orange County</h1>
          <p>
            We remodel kitchens, bathrooms and whole homes, build additions and
            plan accessory dwelling units. Our first question is how you use the
            space today.
          </p>
          <Link className="line" href="/services">
            Explore our services <ArrowUpRight className="link-arrow" strokeWidth={1.6} aria-hidden />
          </Link>
        </div>
        <figure>
          <Image
            src="/images/gallery-8.jpg"
            alt="Dining nook and matching kitchen cabinetry in Garden Grove"
            sizes="(max-width:760px) 88vw, 45vw"
            fill
            preload
          />
          <figcaption>Garden Grove · Kitchen remodel</figcaption>
        </figure>
      </header>
      <Credentials />
      <section className="spread wrap muted">
        <figure>
          <Image
            src="/images/gallery-6.jpg"
            alt="Recessed lights fitted into custom built-in shelves in Anaheim"
            sizes="(max-width:760px) 88vw, 45vw"
            fill
          />
        </figure>
        <div>
          <p className="kicker">Craftsmanship</p>
          <h2>What goes behind the finish</h2>
          <p>
            In this Anaheim alcove, a light sits beneath each shelf. The detail
            starts with planning where the wiring runs and how to reach the
            driver once the cabinetry is in place.
          </p>
          <p>
            We bring those decisions into the written scope. You can compare
            allowances, ask about the sequence of work and review changes before
            the next trade starts.
          </p>
          <Link className="line" href="/projects#anaheim-interior">
            See the Anaheim built-ins <ArrowUpRight className="link-arrow" strokeWidth={1.6} aria-hidden />
          </Link>
        </div>
      </section>
      <Process />
      <div className="wrap reading">
        <Link href="/locations">Find your city</Link>
        <Link href="/blog/how-to-hire-contractor-orange-county">
          Choosing a contractor
        </Link>
      </div>
      <Invitation />
    </div>
  );
}
