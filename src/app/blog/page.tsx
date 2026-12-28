import { ArrowDownRight } from "lucide-react";
import { Invitation, Story } from "@/components/Journal";
import type { Metadata } from "next";

import { getBlogPosts } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Orange County Remodeling Guides",
  description:
    "Expert remodeling tips, cost guides, and home improvement advice for Orange County homeowners from Ulloa Construction in Anaheim, CA.",
  alternates: { canonical: "https://www.ulloa-construction.com/blog" },
};

export default function BlogPage() {
  const posts = getBlogPosts();
  const feature =
    posts.find((p) => p.slug === "kitchen-remodel-cost-orange-county") ??
    posts[0];
  const sections = [
    "Kitchens & bathrooms",
    "ADUs & additions",
    "Materials & planning",
  ];
  const group = (slug: string) =>
    /^(kitchen|bathroom)/.test(slug)
      ? 0
      : /^(adu|home-addition)/.test(slug)
        ? 1
        : 2;
  return (
    <div className="design editorial">
      <header className="wrap">
        <p className="kicker">The Ulloa Construction Journal</p>
        <h1>Orange County remodeling guides</h1>
        <nav className="reading" aria-label="Journal topics">
          {sections.map((s, i) => (
            <a key={s} href={"#topic-" + i}>
              {s} <ArrowDownRight className="link-arrow" strokeWidth={1.6} aria-hidden />
            </a>
          ))}
        </nav>
      </header>
      <Story post={feature} featured />
      {sections.map((s, i) => (
        <section className="wrap" key={s} id={"topic-" + i}>
          <h2>{s}</h2>
          <div className="stories">
            {posts
              .filter((p) => p !== feature && group(p.slug) === i)
              .map((p) => (
                <Story key={p.slug} post={p} />
              ))}
          </div>
        </section>
      ))}
      <Invitation />
    </div>
  );
}
