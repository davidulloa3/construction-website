import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

const steps = [
  [
    "Consultation",
    "Walk through the rooms with us. Show us what gets in your way, what you want to keep and where you’d like to spend.",
  ],
  [
    "Design and planning",
    "Compare layouts, choose materials and review a written scope. Confirm permit responsibilities and delivery dates before demolition.",
  ],
  [
    "Construction",
    "Follow the work from site protection and framing through rough plumbing, wiring, inspections and finishes.",
  ],
  [
    "Final walkthrough",
    "Try the fixtures, open the drawers and check the finishes together. List any remaining work and agree on next steps.",
  ],
];
export function Process() {
  return (
    <section className="wrap" id="process">
      <h2>Our Simple Remodeling Process</h2>
      <ol className="sequence">
        {steps.map(([title, text], i) => (
          <li key={title}>
            <span>0{i + 1}</span>
            <h3>{title}</h3>
            <p>{text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
export function Credentials() {
  return (
    <div className="credentials">
      <span>Ulloa Construction · Anaheim, CA</span>
      <a href="https://www.cslb.ca.gov/OnlineServices/CheckLicenseII/LicenseDetail.aspx?LicNum=1144906">
        CSLB #1144906 · B General Building <ArrowUpRight className="link-arrow" strokeWidth={1.6} aria-hidden />
      </a>
      <a href="tel:+17144871860">(714) 487-1860</a>
    </div>
  );
}
export function HomeNeeds() {
  return (
    <section className="spread wrap muted">
      <div>
        <p className="kicker">Planning a remodel</p>
        <h2>If any of this sounds like you, let’s talk</h2>
        <p>
          Two people can’t cook comfortably in your kitchen. The bathroom still
          has a tub nobody uses. You need a quiet room for work or a place for a
          parent to live.
        </p>
        <p>
          Start with the part of your day that feels hardest. We can walk
          through whether a different layout, a focused update or an addition
          would help.
        </p>
        <a className="solid home-consultation" href="#estimate">
          Schedule a consultation <ArrowUpRight className="link-arrow" strokeWidth={1.6} aria-hidden />
        </a>
      </div>
      <figure>
        <Image
          fill
          sizes="(max-width:760px) 88vw, 45vw"
          src="/projects/orange-media-cabinetry/custom-media-wall.webp"
          alt="Built-in media wall in Orange with illuminated wood shelves and painted cabinets"
        />
      </figure>
    </section>
  );
}
export function Approach() {
  return (
    <section className="spread wrap muted">
      <h2>Working with Ulloa Construction</h2>
      <div>
        <p>
          Our Anaheim team coordinates design decisions, permitting and
          construction. A written scope gives you a way to compare material
          allowances and understand which items are included.
        </p>
        <p>
          During a remodel, we plan access to the rooms you still use and
          discuss changes before the next trade starts.
        </p>
        <Link className="line" href="/about">
          About our company <ArrowUpRight className="link-arrow" strokeWidth={1.6} aria-hidden />
        </Link>
      </div>
    </section>
  );
}
