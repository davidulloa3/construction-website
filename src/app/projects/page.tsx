import Image from "next/image";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Projects & Portfolio",
  description:
    "Browse Ulloa Construction's portfolio of completed projects across Orange County, CA: kitchen renovations, home remodels, new construction, bathrooms, and more in Anaheim and OC.",
  alternates: {
    canonical: "https://www.ulloa-construction.com/projects",
  },
};

const projects = [
  {
    title: "Modern Kitchen Renovation",
    location: "Anaheim Hills, CA",
    category: "Kitchen",
    image: "/images/gallery-2.jpg",
    description:
      "Open racks and glass doors keep stemware within reach. Under-cabinet lighting picks out the diamond backsplash and illuminates the counter beside the refrigerator.",
  },
  {
    title: "Custom Living Room & Accent Wall",
    location: "Yorba Linda, CA",
    category: "Interior",
    image: "/images/gallery-10.jpg",
    description:
      "Diagonal wood trim frames the television. A single paint color across the wall and molding keeps the pattern subtle under the recessed lights.",
  },
  {
    title: "Stone and wood bathroom",
    location: "Irvine, CA",
    category: "Bathroom",
    image: "/images/gallery-3.jpg",
    description:
      "Two vessel sinks share a long wood vanity. Wall-mounted fixtures free up space on the dark counter and leave the textured wall visible between the mirrors.",
  },
  {
    title: "Custom Built-In & LED Shelving",
    location: "Anaheim, CA",
    category: "Interior",
    image: "/images/gallery-6.jpg",
    description:
      "A tall, narrow recess became a series of display shelves. Integrated lights follow the edges of the opening, so objects on the lower shelves stay visible.",
  },
  {
    title: "Bath and shower remodel",
    location: "Fullerton, CA",
    category: "Bathroom",
    image: "/images/gallery-4.jpg",
    description:
      "A freestanding tub sits beside the tiled shower. A niche holds bath products within reach, keeping the rim of the tub clear.",
  },
  {
    title: "Open Concept Kitchen Remodel",
    location: "Garden Grove, CA",
    category: "Kitchen",
    image: "/images/gallery-8.jpg",
    description:
      "Matching white cabinets extend into the dining area. The chandelier centers the table while leaving an open route to the front door.",
  },
];

export default function ProjectsPage() {
  return (
    <div className="design">
      <div className="wrap">
        <p className="kicker">Orange County</p>
        <h1>Selected projects</h1>
      </div>
      {projects.map((project, index) => (
        <article className="spread wrap case" key={project.title}>
          <figure>
            <Image
              src={project.image}
              alt={project.title + " in " + project.location}
              fill
              sizes="(max-width:760px) 90vw, 45vw"
              preload={index === 0}
            />
          </figure>
          <div>
            <p className="kicker">{project.location}</p>
            <h2>{project.title}</h2>
            <p>{project.description}</p>
            <Link
              className="line"
              href={
                "/services/" + project.category.toLowerCase() + "-remodeling"
              }
            >
              {project.category} remodeling ↗
            </Link>
          </div>
        </article>
      ))}
      <div className="wrap actions">
        <Link className="solid" href="/contact">
          Request an estimate ↗
        </Link>
        <a className="line" href="tel:+17144871860">
          (714) 487-1860
        </a>
      </div>
    </div>
  );
}
