import { ArrowUpRight } from "lucide-react";
import { Invitation, Story, JournalPhoto } from "@/components/Journal";
import { Breadcrumbs, businessId } from "@/components/SearchContext";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPost, blogSlugList, getBlogPosts } from "@/lib/blog";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return blogSlugList.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  const metaTitle = post.metaTitle ?? `${post.title} | Ulloa Construction`;
  return {
    title: { absolute: metaTitle },
    description: post.metaDescription,
    alternates: {
      canonical: `https://www.ulloa-construction.com/blog/${slug}`,
    },
    openGraph: {
      type: "article",
      title: post.ogTitle ?? metaTitle,
      description: post.ogDescription ?? post.metaDescription,
      url: `https://www.ulloa-construction.com/blog/${slug}`,
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.metaDescription,
    datePublished: post.date,
    author: {
      "@type": "Organization",
      "@id": businessId,
      name: "Ulloa Construction",
      url: "https://www.ulloa-construction.com",
    },
    publisher: {
      "@type": "Organization",
      "@id": businessId,
      name: "Ulloa Construction",
      url: "https://www.ulloa-construction.com",
      logo: {
        "@type": "ImageObject",
        url: "https://www.ulloa-construction.com/favicon.png",
      },
    },
  };

  // Related posts: up to 2 other posts
  const allPosts = getBlogPosts();
  const topic = slug.split("-")[0];
  const relatedPosts = allPosts
    .filter((p) => p.slug !== slug)
    .sort(
      (a, b) =>
        Number(b.slug.startsWith(topic)) - Number(a.slug.startsWith(topic)),
    )
    .slice(0, 2);
  const service = slug.includes("bathroom")
    ? "bathroom-remodeling"
    : slug.includes("kitchen")
      ? "kitchen-remodeling"
      : slug.includes("adu")
        ? "adu-construction"
        : slug.includes("smart-home")
          ? "smart-home-upgrades"
          : slug.includes("roof")
            ? "roofing"
            : slug.includes("flooring")
              ? "flooring"
              : slug.includes("addition")
                ? "room-additions"
                : null;

  return (
    <div className="design editorial">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Breadcrumbs
        trail={[
          ["Guides", "/blog"],
          [post.title, "/blog/" + slug],
        ]}
      />
      {/* ── Article ───────────────────────────────────────────── */}
      <article className="reader wrap">
        <div className="max-w-3xl mx-auto">
          {/* Header */}
          <header className="mb-10">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-current leading-tight mb-6">
              {post.title}
            </h1>
            <div className="flex flex-wrap items-center gap-4 text-sm text-current">
              <time dateTime={post.date}>
                {new Date(post.date).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                  timeZone: "UTC",
                })}
              </time>
              <span aria-hidden="true">·</span>
              <span>{post.readTime}</span>
              <span aria-hidden="true">·</span>
              <span>Ulloa Construction Team</span>
            </div>
          </header>

          <JournalPhoto post={post} priority />
          <div
            className="article-copy"
            dangerouslySetInnerHTML={{ __html: post.body }}
          />

          {service && (
            <Link className="underline" href={"/services/" + service}>
              Explore {service.replaceAll("-", " ").replace("adu", "ADU")} in
              Orange County <ArrowUpRight className="link-arrow" strokeWidth={1.6} aria-hidden />
            </Link>
          )}
        </div>
      </article>
      {relatedPosts.length > 0 && (
        <section className="wrap">
          <h2>More remodeling guides</h2>
          <div className="stories">
            {relatedPosts.map((p) => (
              <Story key={p.slug} post={p} />
            ))}
          </div>
        </section>
      )}
      <Invitation />
    </div>
  );
}
