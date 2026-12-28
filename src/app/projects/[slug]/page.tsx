import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  photo,
  services,
  visibleStudies,
  type Study,
  type Plate,
} from "@/lib/caseStudies";
import Comparison from "../Comparison";

const origin = "https://www.ulloa-construction.com";
type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return visibleStudies.map(({ slug }) => ({ slug }));
}
async function getStudy({ params }: Props) {
  const { slug } = await params;
  return visibleStudies.find((s) => s.slug === slug) ?? notFound();
}
export async function generateMetadata(props: Props) {
  const s = await getStudy(props);
  const url = "/projects/" + s.slug;
  const meta = { title: s.title, description: s.description };
  const images = [{ url: photo(s, s.cover.file), alt: s.cover.alt }];
  return {
    ...meta,
    alternates: { canonical: url },
    openGraph: { ...meta, url, images, type: "article" },
    twitter: { ...meta, images, card: "summary_large_image" },
    ...(!s.approved ? { robots: { index: false, follow: false } } : {}),
  };
}
const labels = {
  existing: "Existing conditions",
  design: "Design & planning",
  finishes: "Materials & finishes",
  construction: "Construction progress",
  completed: "Completed project",
};
function Chapter({
  study: s,
  kind,
  index,
}: {
  study: Study;
  kind: keyof typeof labels;
  index: number;
}) {
  const section = s[kind];
  if (!section) return null;
  const heading = (
    <h2>
      <span className="folio-label">{String(index + 1).padStart(2, "0")}</span>
      {kind === "finishes" ? labels[kind] : s[kind]?.title}
    </h2>
  );
  if (Array.isArray(section))
    return (
      <section className="folio-chapter">
        {heading}
        <ul className="folio-samples">
          {section.map((x) => (
            <li key={x.file}>
              <Image
                src={photo(s, x.file)}
                width={500}
                height={300}
                alt=""
                sizes="(max-width:760px) 44vw, 22vw"
              />
              <strong>{x.name}</strong>
              {x.detail}
            </li>
          ))}
        </ul>
      </section>
    );
  return (
    <section
      className={"folio-chapter chapter-" + kind}
      data-single={section.images.length === 1}
    >
      <div>
        {heading}
        <p>{section.text}</p>
      </div>
      <div className="folio-plates">
        {section.images.map((x: Plate) => (
          <figure key={x.file} data-wide={x.width / x.height > 2}>
            <Image
              src={photo(s, x.file)}
              alt={x.alt}
              width={x.width}
              height={x.height}
              sizes={
                x.width / x.height > 2 ? "90vw" : "(max-width:760px) 90vw, 48vw"
              }
            />
            <figcaption>{x.caption}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
export default async function CaseStudy(props: Props) {
  const s = await getStudy(props);
  const url = origin + "/projects/" + s.slug;
  const crumbs = [
    ["Home", "/"],
    ["Projects", "/projects"],
    [s.title, "/projects/" + s.slug],
  ];
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        name: s.title,
        url,
        description: s.description,
        primaryImageOfPage: {
          "@type": "ImageObject",
          contentUrl: origin + photo(s, s.cover.file),
          caption: s.cover.alt,
        },
        spatialCoverage: { "@type": "City", name: s.location },
        publisher: {
          "@type": "Organization",
          name: "Ulloa Construction",
          url: origin,
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: crumbs.map(([name, path], i) => ({
          "@type": "ListItem",
          name,
          item: origin + path,
          position: i + 1,
        })),
      },
    ],
  };
  const parts = (Object.keys(labels) as (keyof typeof labels)[]).filter((k) =>
    k === "finishes" ? s.finishes?.length : s[k]?.images.length,
  );
  const compare = (x: Plate) => ({ src: photo(s, x.file), alt: x.alt });
  return (
    <article className="folio-study">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
        }}
      />
      <nav aria-label="Breadcrumb">
        {crumbs.map(([name, path], i) =>
          i === 2 ? (
            <span key={path} aria-current="page">
              {name}
            </span>
          ) : (
            <Link key={path} href={path}>
              {name}
            </Link>
          ),
        )}
      </nav>
      <header
        className="folio-feature"
        data-portrait={s.cover.height > s.cover.width}
      >
        <div>
          <p className="folio-label">
            {s.status} &nbsp; / &nbsp; {s.category}
          </p>
          <h1>{s.title}</h1>
          <p>{s.overview}</p>
          <Link className="folio-link" href={"/locations/" + s.city}>
            {s.location}
          </Link>
        </div>
        <Image
          src={photo(s, s.cover.file)}
          width={s.cover.width}
          height={s.cover.height}
          alt={s.cover.alt}
          sizes="(max-width:760px) 100vw, 54vw"
          fetchPriority="high"
          preload
        />
      </header>
      {parts.map((kind, index) => (
        <Chapter key={kind} study={s} kind={kind} index={index} />
      ))}
      {s.comparison && (
        <Comparison
          before={compare(s.comparison.before)}
          after={compare(s.comparison.after)}
        />
      )}
      <div className="folio-related">
        <Link href="/projects">All projects</Link>
        <Link href={"/services/" + services[s.category]}>
          Explore {s.category}
        </Link>
      </div>
    </article>
  );
}
