import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { BlogPost } from "@/lib/blog";
import { projects } from "@/lib/portfolio";

function artwork(slug: string) {
  if (slug.startsWith("kitchen")) return projects[0];
  if (slug.startsWith("bathroom"))
    return projects[slug.includes("permit") ? 4 : 2];
  if (slug.startsWith("adu")) return projects[slug.includes("rules") ? 3 : 5];
  if (slug.includes("flooring")) return projects[5];
  if (slug.includes("smart-home")) return projects[1];
  if (slug.includes("roof")) return null;
  return projects[slug.includes("contractor") ? 0 : 1];
}

export function JournalPhoto({
  post,
  priority = false,
}: {
  post: BlogPost;
  priority?: boolean;
}) {
  const project = artwork(post.slug);
  if (!project) return null;
  return (
    <figure className="journal-photo">
      <Image
        src={project.image}
        alt={project.title + " in " + project.location}
        fill
        preload={priority}
        sizes={
          priority
            ? "(max-width:760px) 90vw, 60vw"
            : "(max-width:760px) 90vw, 42vw"
        }
      />
      <figcaption>
        {project.location} · {project.category} detail
      </figcaption>
    </figure>
  );
}

export function Story({
  post,
  featured = false,
}: {
  post: BlogPost;
  featured?: boolean;
}) {
  const Title = featured ? "h2" : "h3";
  return (
    <article className={featured ? "spread wrap muted lead-story" : "story"}>
      <JournalPhoto post={post} priority={featured} />
      <div>
        {featured && <p className="kicker">Featured guide</p>}
        <p className="dateline">
          <time dateTime={post.date}>
            {new Date(post.date).toLocaleDateString("en-US", {
              month: "long",
              day: "numeric",
              year: "numeric",
              timeZone: "UTC",
            })}
          </time>{" "}
          · {post.readTime}
        </p>
        <Title>
          <Link className="story-title" href={"/blog/" + post.slug}>
            {post.title} <ArrowUpRight className="link-arrow" strokeWidth={1.6} aria-hidden />
          </Link>
        </Title>
        <p>{post.excerpt}</p>
      </div>
    </article>
  );
}

export function Invitation() {
  return (
    <section className="spread wrap muted">
      <h2>Tell us about your home</h2>
      <div className="actions">
        <Link className="solid" href="/contact">
          Request a consultation <ArrowUpRight className="link-arrow" strokeWidth={1.6} aria-hidden />
        </Link>
        <a className="line" href="tel:+17144871860">
          (714) 487-1860
        </a>
      </div>
    </section>
  );
}
