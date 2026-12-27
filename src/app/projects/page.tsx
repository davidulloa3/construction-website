import { projects, projectId } from "@/lib/portfolio";
import Image from "next/image";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Orange County Remodeling Portfolio",
  description:
    "Browse Ulloa Construction's portfolio of completed projects across Orange County, CA: kitchen renovations, home remodels, bathrooms and built-ins in Anaheim and OC.",
  alternates: {
    canonical: "https://www.ulloa-construction.com/projects",
  },
};

export default function ProjectsPage() {
  return (
    <div className="design">
      <div className="wrap">
        <p className="kicker">Orange County</p>
        <h1>Orange County remodeling projects</h1>
      </div>
      {projects.map((project, index) => (
        <article
          id={projectId(project)}
          className="spread wrap case"
          key={project.title}
        >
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
            <p>{project.tip}</p>
            <Link className="line mr-5" href={"/locations/" + project.city}>
              {project.location}
            </Link>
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
