import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { projectId, projects } from "@/lib/portfolio";
import { photo, visibleStudies, type Category } from "@/lib/caseStudies";
import Filters from "./Filters";

const title = "Orange County Remodeling Portfolio";
const description =
  "Explore Orange County kitchen, bathroom and interior renovations through project photographs, cabinet drawings and design studies by Ulloa Construction.";
export const metadata = {
  title,
  description,
  alternates: { canonical: "/projects" },
  openGraph: {
    title,
    description,
    url: "/projects",
    images: [
      visibleStudies[0]
        ? photo(visibleStudies[0], visibleStudies[0].cover.file)
        : projects[0].image,
    ],
  },
};
const categories: Record<string, Category> = {
  Kitchen: "Kitchens",
  Interior: "Interior renovations",
  Bathroom: "Bathrooms",
};

// Keep the established city links and describe the visible view on each card.
const cardDetails: Record<string, { alt: string; description: string }> = {
  "/images/gallery-3.jpg": {
    alt: "Freestanding tub beside a glass shower and textured tile wall",
    description:
      "The glass shower panel keeps the view open from the tub to the recessed shelf. Textured tile lines the back of the shower.",
  },
  "/images/gallery-4.jpg": {
    alt: "Long wood vanity with two vessel sinks and wall-mounted faucets",
    description:
      "Two vessel sinks share a long wood vanity. Wall-mounted faucets leave room on the dark counter beneath the lights.",
  },
};

export default function ProjectsPage() {
  const cards = [
    ...visibleStudies.map((s, i) => ({
      id: s.slug,
      category: s.category,
      content:
        i > 0 ? (
          <Link
            className="folio-card folio-study-card"
            prefetch={false}
            href={"/projects/" + s.slug}
          >
            <Image
              alt={s.cover.alt}
              src={photo(s, s.cover.file)}
              width={s.cover.width}
              height={s.cover.height}
              sizes="(max-width:760px) 92vw, 43vw"
            />
            <p className="folio-label">
              {s.category} &nbsp; / &nbsp; {s.status} &nbsp; / &nbsp;{" "}
              {s.location}
            </p>
            <h2>{s.title}</h2>
            <span className="folio-link">
              View case study{" "}
              <ArrowUpRight aria-hidden size={18} strokeWidth={1.6} />
            </span>
          </Link>
        ) : (
          <Link
            className="folio-feature"
            data-portrait={s.cover.height > s.cover.width}
            prefetch={false}
            href={"/projects/" + s.slug}
          >
            <div>
              <p className="folio-label">
                {s.category} &nbsp; / &nbsp; {s.status} &nbsp; / &nbsp;{" "}
                {s.location}
              </p>
              <h2>{s.title}</h2>
              <span className="folio-link">
                View case study{" "}
                <ArrowUpRight aria-hidden size={18} strokeWidth={1.6} />
              </span>
            </div>
            <Image
              alt={s.cover.alt}
              src={photo(s, s.cover.file)}
              width={s.cover.width}
              height={s.cover.height}
              fetchPriority="high"
              preload
              sizes="(max-width:760px) 92vw, 50vw"
            />
          </Link>
        ),
    })),
    ...projects.map((p, i) => ({
      id: projectId(p),
      category: categories[p.category],
      content: (
        <div className="folio-card">
          <figure>
            <Image
              fill
              src={p.image}
              alt={(cardDetails[p.image]?.alt ?? p.title) + " in " + p.location}
              sizes="(max-width:760px) 92vw, 43vw"
              preload={i === 0 && !visibleStudies.length}
            />
          </figure>
          <p className="folio-label">
            {p.category} &nbsp; / &nbsp; Completed &nbsp; / &nbsp;{" "}
            <Link href={"/locations/" + p.city}>{p.location}</Link>
          </p>
          <h2>{p.title}</h2>
          <p>{cardDetails[p.image]?.description ?? p.description}</p>
          <details>
            <summary>Planning detail</summary>
            <p>{p.tip}</p>
          </details>
          <Link
            className="folio-link"
            href={"/services/" + p.category.toLowerCase() + "-remodeling"}
          >
            {p.category} remodeling{" "}
            <ArrowUpRight size={16} strokeWidth={1.6} aria-hidden />
          </Link>
        </div>
      ),
    })),
  ];
  return (
    <div className="folio-index">
      <p className="folio-label">
        Ulloa Construction &nbsp; / &nbsp; Orange County
      </p>
      <h1>Selected projects</h1>
      <Filters cards={cards} />
    </div>
  );
}
