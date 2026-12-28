import { ArrowUpRight, ArrowDownRight } from "lucide-react";
import { studios } from "@/components/Design";
import { Invitation } from "@/components/Journal";
import { projects, projectId } from "@/lib/portfolio";
import type { Metadata } from "next";
import Link from "next/link";
import { type CitySlug, locations } from "@/lib/locations";

export const metadata: Metadata = {
  // `absolute` keeps this self-contained title clear of the root layout's
  // "%s | Ulloa Construction …" template.
  title: { absolute: "Orange County Service Areas | Ulloa Construction" },
  description:
    "Ulloa Construction is a licensed general contractor (CSLB #1144906) serving all 34 cities of Orange County, CA. Find your city for local kitchen, bathroom, and remodeling details.",
  alternates: { canonical: "https://www.ulloa-construction.com/locations" },
};

/**
 * Region groupings for the 34 OC city pages, derived from each city's existing
 * `callout` copy (North / Central / South / Coastal). Together these cover
 * every CitySlug exactly once.
 */
const regions: { title: string; blurb: string; slugs: CitySlug[] }[] = [
  {
    title: "North Orange County",
    blurb:
      "From our Anaheim home base out to Fullerton, Brea, and Yorba Linda, we work across North OC's Craftsman bungalows, mid-century ranchers, and hillside custom homes.",
    slugs: [
      "anaheim",
      "brea",
      "buena-park",
      "cypress",
      "fullerton",
      "la-habra",
      "la-palma",
      "los-alamitos",
      "placentia",
      "stanton",
      "yorba-linda",
    ],
  },
  {
    title: "Central Orange County",
    blurb:
      "Historic Old Towne Orange, the Eastside of Costa Mesa, Tustin Ranch, and the neighborhoods of Santa Ana and Garden Grove, spanning nearly every construction era in the county.",
    slugs: [
      "costa-mesa",
      "fountain-valley",
      "garden-grove",
      "orange",
      "santa-ana",
      "tustin",
      "villa-park",
      "westminster",
    ],
  },
  {
    title: "South Orange County",
    blurb:
      "Master-planned communities and hillside neighborhoods from Irvine and Mission Viejo down through Rancho Santa Margarita, Laguna Niguel, and San Clemente, where HOA design review is part of nearly every project.",
    slugs: [
      "aliso-viejo",
      "dana-point",
      "irvine",
      "laguna-beach",
      "laguna-hills",
      "laguna-niguel",
      "laguna-woods",
      "lake-forest",
      "mission-viejo",
      "rancho-santa-margarita",
      "san-clemente",
      "san-juan-capistrano",
    ],
  },
  {
    title: "Coastal Orange County",
    blurb:
      "Salt air and tight setbacks call for marine-grade materials and Coastal Commission know-how in Newport Beach, Huntington Beach, and Seal Beach.",
    slugs: ["huntington-beach", "newport-beach", "seal-beach"],
  },
];

const nameBySlug = new Map(locations.map((l) => [l.slug, l.name]));

const itemListJsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Ulloa Construction Orange County Service Areas",
  itemListElement: locations.map((loc, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: loc.name,
    url: `https://www.ulloa-construction.com/locations/${loc.slug}`,
  })),
};

export default function LocationsHubPage() {
  return (
    <div className="design editorial">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }}
      />
      <header className="wrap">
        <p className="kicker">Service areas · Anaheim, California</p>
        <h1>Home remodeling across Orange County</h1>
        <p className="mt-6">
          Choose a region to find your city, local remodeling services and
          planning guides.
        </p>
        <nav className="reading" aria-label="Jump to region">
          {regions.map(({ title, slugs }) => (
            <a href={"#region-" + slugs[0]} key={title}>
              {title.split(" ")[0]} <ArrowDownRight className="link-arrow" strokeWidth={1.6} aria-hidden />
            </a>
          ))}
        </nav>
      </header>
      {regions.map(({ title, slugs, blurb }, i) => (
        <section
          className={"wrap region " + (i % 2 ? "" : "muted")}
          key={title}
          id={"region-" + slugs[0]}
        >
          <div>
            <h2>{title}</h2>
            <p>{blurb}</p>
            {projects
              .filter((project) => slugs.some((s) => s === project.city))
              .map((project) => (
                <Link
                  className="line"
                  key={project.title}
                  href={"/projects#" + projectId(project)}
                >
                  {project.location} · {project.category} project <ArrowUpRight className="link-arrow" strokeWidth={1.6} aria-hidden />
                </Link>
              ))}
          </div>
          <ul>
            {slugs.map((slug) => (
              <li key={slug}>
                <Link prefetch={false} href={"/locations/" + slug}>
                  {nameBySlug.get(slug)} <span aria-hidden="true"><ArrowUpRight className="link-arrow" strokeWidth={1.6} aria-hidden /></span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
      <section className="wrap">
        <h2>Remodeling services</h2>
        <div className="reading">
          {studios.map((s) => (
            <Link key={s.slug} href={"/services/" + s.slug}>
              {s.name}
            </Link>
          ))}
        </div>
      </section>
      <Invitation />
    </div>
  );
}
