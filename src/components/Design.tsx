import Image from "next/image";
import Link from "next/link";
import type { ServiceData } from "@/lib/services";
import InlineEstimateForm from "./InlineEstimateForm";

export const studios = [
  {
    slug: "kitchen-remodeling",
    name: "Kitchen remodeling",
    photo: "gallery-1.jpg",
    alt: "A white kitchen island facing a cooktop and wall ovens",
    intro:
      "Plan the path from refrigerator to sink to range. We fit cabinetry, task lighting and work surfaces around the way you cook.",
    detail: "A place to gather",
    example:
      "The raised counter gives guests a place to sit while keeping the cooking surface on the working side. Wall ovens free up storage below the cooktop.",
    question: "What should I choose before ordering cabinets?",
    answer:
      "Start with appliance models, sink dimensions and a measured plan. Check door swings, drawer clearance and aisle widths with the island marked out on the floor.",
  },
  {
    slug: "bathroom-remodeling",
    name: "Bathroom remodeling",
    photo: "gallery-3.jpg",
    alt: "Wood double vanity with vessel sinks and a tiled wet area",
    intro:
      "Build a bathroom around the morning routine, from vanity storage and mirror lighting to shower access, ventilation and waterproofing.",
    detail: "Two sinks, one continuous counter",
    example:
      "Wall-mounted faucets keep the counter clear around the vessel sinks. A dark surface separates the grain of the vanity from the textured wall tile.",
    question: "Can I replace a tub with a walk-in shower?",
    answer:
      "A site visit helps establish the drain position, floor depth and space for glass. Decide early whether you want a low curb, a bench or recessed storage.",
  },
  {
    slug: "interior-remodeling",
    name: "Full-home remodeling",
    photo: "gallery-8.jpg",
    alt: "Kitchen and dining area connected by matching white millwork",
    intro:
      "Coordinate kitchens, bathrooms, flooring and millwork in one plan. We look at how rooms connect and which areas need to stay usable during construction.",
    detail: "Storage across the dining room",
    example:
      "The kitchen cabinetry continues into a dining alcove. Matching doors tie the rooms together while a clear path remains between the table and the entry.",
    question: "Can work be divided into phases?",
    answer:
      "Yes. Start with shared systems and consider how workers will reach each room. Group flooring and paint where possible to avoid visible transitions and repeated setup.",
  },
  {
    slug: "adu-construction",
    name: "ADU construction",
    photo: "gallery-6.jpg",
    alt: "Built-in shelving with individual lights in a narrow alcove",
    intro:
      "Compare a garage conversion with a detached accessory dwelling unit. Start with site access, utility routes and privacy between the two homes.",
    detail: "Designing for a smaller footprint",
    example:
      "This interior detail from our portfolio illustrates a storage option for compact rooms. Recessed lighting makes each shelf useful without taking up floor space. It is a finish reference for ADU planning.",
    question: "What helps at an initial ADU consultation?",
    answer:
      "Bring a site plan if available, photos of the garage or yard, and the address. Note where a separate entrance might go and how the new space will be used.",
  },
];
type Studio = (typeof studios)[number];
export function Questions({ items }: { items: string[][] }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map(([name, text]) => ({
      "@type": "Question",
      name,
      acceptedAnswer: { "@type": "Answer", text },
    })),
  };
  return (
    <section className="spread wrap">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
        }}
      />
      <h2>Common questions</h2>
      <div>
        {items.map(([q, a]) => (
          <details key={q}>
            <summary>{q}</summary>
            <p>{a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
export function Areas({
  cities,
}: {
  cities: { name: string; href: string }[];
}) {
  return (
    <section className="spread wrap" id="service-area">
      <div>
        <p className="kicker">Based in Anaheim</p>
        <h2>Orange County</h2>
      </div>
      <div>
        <p>
          We serve all 34 cities in Orange County. Select your city for local
          project guidance, from coastal finishes to planning work in older
          neighborhoods.
        </p>
        <div className="cities">
          {cities.map((c) => (
            <Link key={c.href} href={c.href}>
              {c.name}
            </Link>
          ))}
          <Link href="/locations">All cities →</Link>
        </div>
      </div>
    </section>
  );
}
export function Directory({ omit }: { omit?: string }) {
  return (
    <section id="services" className="wrap">
      <div className="caption">
        <h2>{omit ? "Other services" : "Our services"}</h2>
        <Link className="line" href="/services">
          All services ↗
        </Link>
      </div>
      <div className="directory">
        {studios
          .filter((s) => s.slug !== omit)
          .map((s) => (
            <Link href={"/services/" + s.slug} key={s.slug}>
              <div>
                <Image
                  src={"/images/" + s.photo}
                  alt={s.alt}
                  fill
                  sizes="(max-width:700px) 90vw, 31vw"
                />
              </div>
              <h3>
                {s.name} <span aria-hidden>↗</span>
              </h3>
            </Link>
          ))}
      </div>
    </section>
  );
}
export function Primary({
  service,
  s,
  cities,
}: {
  service: ServiceData;
  s: Studio;
  cities: { name: string; href: string }[];
}) {
  const url = "https://www.ulloa-construction.com/services/" + s.slug;
  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: s.name,
    description: s.intro,
    url,
    areaServed: "Orange County, CA",
    provider: {
      "@id": "https://www.ulloa-construction.com/#business",
      "@type": "GeneralContractor",
      name: "Ulloa Construction",
      telephone: "+17144871860",
    },
  };
  return (
    <div className="design">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <section className="spread wrap opening">
        <div>
          <p className="kicker">Orange County, CA</p>
          <h1>{s.name}</h1>
          <p>{s.intro}</p>
          <a href="#estimate" className="solid">
            Request a free estimate ↗
          </a>
        </div>
        <figure>
          <Image
            preload
            fill
            sizes="(max-width:760px) 90vw, 48vw"
            src={"/images/" + s.photo}
            alt={s.alt}
          />
          {s.slug === "adu-construction" && (
            <figcaption>Interior detail · Design reference</figcaption>
          )}
        </figure>
      </section>
      <section className="spread wrap">
        <div>
          <p className="kicker">
            {s.slug === "adu-construction"
              ? "Interior reference"
              : "Project detail"}
          </p>
          <h2>{s.detail}</h2>
          <p>{s.example}</p>
          <Link className="line" href="/projects">
            View the portfolio ↗
          </Link>
        </div>
        <div>
          <h3>Scope options</h3>
          <ul>
            {service.included.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>
      <Areas cities={cities} />
      <Questions
        items={[
          [s.question, s.answer],
          ...(service.faqs ?? [])
            .filter(({ q }) =>
              /countertop|waterproofing|tile options|verify a contractor|typically include|handle the ADU permit/i.test(
                q,
              ),
            )
            .map(({ q, a }) => [q, a]),
          [
            "What goes into a written estimate?",
            "We review site conditions, labor, materials and the selected scope. Share any plans, preferred finishes and timing constraints so we can discuss allowances and exclusions.",
          ],
        ]}
      />
      <div id="estimate" className="inquiry">
        <InlineEstimateForm
          defaultService={service.name}
          heading={
            "Plan your " +
            (s.slug === "adu-construction"
              ? "ADU"
              : s.name.replace(" remodeling", " remodel"))
          }
          subheading="Tell us your city and what you have in mind, or call (714) 487-1860."
        />
      </div>
      <Directory omit={s.slug} />
    </div>
  );
}
