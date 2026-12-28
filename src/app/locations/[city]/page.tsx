import { ArrowUpRight } from "lucide-react";
import {projects,projectId} from "@/lib/portfolio";
import Image from "next/image";
import {Breadcrumbs,businessId} from "@/components/SearchContext";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import InlineEstimateForm from "@/components/InlineEstimateForm";
import ZigzagTimeline from "@/components/ZigzagTimeline";
import { cityServiceSlugs, cityServiceTemplates } from "@/lib/cityServices";
import {
  allServiceNames,
  allServiceSlugs,
  getLocation,
  locationSeo,
  locationSlugList,
} from "@/lib/locations";

interface Props {
  params: Promise<{ city: string }>;
}

export async function generateStaticParams() {
  return locationSlugList.map((city) => ({ city }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { city } = await params;
  const location = getLocation(city);
  if (!location) return {};
  const seo = locationSeo[location.slug];
  return {
    // `absolute` bypasses the root layout's "%s | Ulloa Construction - Orange
    // County Remodeling" template, which would otherwise double-brand and
    // overrun these already self-contained per-city titles.
    title: { absolute: seo.title },
    description: seo.description,
    alternates: {
      canonical: `https://www.ulloa-construction.com/locations/${city}`,
    },
  };
}

export default async function LocationPage({ params }: Props) {
  const { city } = await params;
  const location = getLocation(city);
  if (!location) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "GeneralContractor","@id":businessId,
    name: "Ulloa Construction",
    telephone: "+1-714-487-1860",
    url: "https://www.ulloa-construction.com",
    hasCredential: {
      "@type": "EducationalOccupationalCredential",
      credentialCategory: "CSLB License",
      identifier: "1144906",
    },
    areaServed: {
      "@type": "City",
      name: location.name,
      containedInPlace: {
        "@type": "AdministrativeArea",
        name: location.county,
      },
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Anaheim",
      addressRegion: "CA",
      addressCountry: "US",
    },

  };

  return (
    <div className="design local"><Breadcrumbs trail={[["Service areas","/locations"],[location.name,"/locations/"+city]]}/>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* ── Hero ──────────────────────────────────────────────── */}
      <section
        className="relative min-h-[55vh] flex items-center justify-center overflow-hidden bg-[#0f0f0f]"
        aria-labelledby="location-hero-heading"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <Image
          fill sizes="100vw"
          src="/images/hero.jpg"
          alt="Wood vanity and stone wall in a remodeled bathroom"
          className="absolute inset-0 w-full h-full object-cover"
          preload
        />
        <div className="absolute inset-0 hero-overlay" aria-hidden="true" />
        <div
          className="absolute bottom-0 left-0 right-0 h-1 bg-amber-500"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
          <p className="inline-flex items-center gap-2 text-amber-400 text-sm font-semibold tracking-widest uppercase mb-5 bg-amber-500/10 border border-amber-500/20 px-4 py-1.5 rounded-full">
            CSLB Lic. #1144906. Serving {location.county}
          </p>
          <h1
            id="location-hero-heading"
            className="text-4xl sm:text-5xl lg:text-6xl font-black text-[#f5f5f5] leading-tight mb-6"
          >
            General Contractor in{" "}
            <br />
            <span className="text-amber-400">{location.name}, CA</span>
          </h1>
          <p className="text-[#a0a0a0] text-lg max-w-2xl mx-auto mb-8">
            {location.callout}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-600 text-white font-bold text-lg px-8 py-4 rounded-lg transition-all hover:scale-105 shadow-lg shadow-amber-500/25"
            >
              Get a Free Estimate
            </Link>
            <a
              href="tel:+17144871860"
              className="inline-flex items-center gap-2 border-2 border-[#f5f5f5]/70 hover:border-[#f5f5f5] text-[#f5f5f5] font-semibold text-lg px-8 py-4 rounded-lg transition-all hover:bg-[#1a1a1a]"
            >
              (714) 487-1860
            </a>
          </div>
        </div>
      </section>

      {/* ── City Copy ─────────────────────────────────────────── */}
      <section
        className="py-16 bg-[#0f0f0f]"
        aria-label="About our work in this city"
      >
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <p className="text-[#a0a0a0] text-lg leading-relaxed">
            {location.para1}
          </p>
          <p className="text-[#a0a0a0] text-lg leading-relaxed">
            {location.para2}
          </p>
          <div className="local-links">{projects.filter(p=>p.city===city).map(p=><Link key={p.title} href={"/projects#"+projectId(p)}>{p.title} · {p.location} <ArrowUpRight className="link-arrow" strokeWidth={1.6} aria-hidden /></Link>)}</div>
          {location.localIntro && (
            <p className="text-[#a0a0a0] text-lg leading-relaxed">
              {location.localIntro}
            </p>
          )}
          {location.serviceCtaHtml && (
            <p
              className="text-[#a0a0a0] text-lg leading-relaxed"
              dangerouslySetInnerHTML={{ __html: location.serviceCtaHtml }}
            />
          )}
          {location.localNote && (
            <p className="text-[#a0a0a0] text-lg leading-relaxed">
              {location.localNote}
            </p>
          )}
          {location.neighborhoods && location.neighborhoods.length > 0 && (
            <div className="pt-2">
              <h2 className="text-xl font-bold text-[#f5f5f5] mb-4">
                Neighborhoods We Serve in {location.name}
              </h2>
              <ul className="flex flex-wrap gap-2.5" role="list">
                {location.neighborhoods.map((hood) => (
                  <li
                    key={hood}
                    className="inline-flex items-center gap-2 bg-[#1a1a1a] border border-[#2a2a2a] rounded-full px-4 py-2 text-sm text-[#a0a0a0]"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      className="w-3.5 h-3.5 fill-[#1565c0] flex-shrink-0"
                      aria-hidden="true"
                    >
                      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                    </svg>
                    {hood}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>

      {/* ── Recent Work Near You ──────────────────────────────── */}
      {location.recentWork && location.recentWork.length > 0 && (
        <section
          className="py-16 bg-[#1a1a1a]"
          aria-labelledby="recent-work-heading"
        >
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2
              id="recent-work-heading"
              className="text-3xl font-black text-[#f5f5f5] mb-3"
            >
              Remodeling ideas for{" "}
              <span className="text-amber-500">{location.name}</span>
            </h2>
            <p className="text-[#a0a0a0] mb-10">
              Consider these example scopes when planning your own project.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {location.recentWork.map((project) => {
                const body = (
                  <>
                    <h3 className="font-bold text-[#f5f5f5] text-lg mb-2 group-hover:text-amber-400 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-[#a0a0a0] text-sm leading-relaxed">
                      {project.scope}
                    </p>
                    {project.serviceSlug && (
                      <p className="mt-4 text-amber-500 text-sm font-semibold flex items-center gap-1">
                        See{" "}
                        {cityServiceTemplates[
                          project.serviceSlug
                        ].name.toLowerCase()}{" "}
                        in {location.name}
                        <svg
                          viewBox="0 0 24 24"
                          className="w-3.5 h-3.5 fill-current"
                          aria-hidden="true"
                        >
                          <path d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z" />
                        </svg>
                      </p>
                    )}
                  </>
                );

                return project.serviceSlug ? (
                  <Link
                    key={project.title}
                    href={`/locations/${location.slug}/${project.serviceSlug}`}
                    className="bg-[#0f0f0f] border border-[#2a2a2a] hover:border-amber-500 rounded-xl p-6 group transition-all hover:shadow-[0_0_20px_rgba(21,101,192,0.15)]"
                  >
                    {body}
                  </Link>
                ) : (
                  <div
                    key={project.title}
                    className="bg-[#0f0f0f] border border-[#2a2a2a] rounded-xl p-6"
                  >
                    {body}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* ── Our Services in This City (featured local pages) ──── */}
      <section
        className="py-16 bg-[#0f0f0f]"
        aria-labelledby="local-services-heading"
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2
            id="local-services-heading"
            className="text-3xl font-black text-[#f5f5f5] mb-3"
          >
            Our Services in{" "}
            <span className="text-[#1565c0]">{location.name}</span>
          </h2>
          <p className="text-[#a0a0a0] mb-10">
            Dedicated {location.name} pages for our most-requested remodeling
            and home upgrade services.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {cityServiceSlugs.map((slug) => (
              <Link
                key={slug}
                href={`/locations/${location.slug}/${slug}`}
                className="bg-[#1a1a1a] border border-[#2a2a2a] hover:border-[#1565c0] rounded-xl p-5 group transition-all hover:shadow-[0_0_20px_rgba(21,101,192,0.15)]"
              >
                <h3 className="font-bold text-[#f5f5f5] group-hover:text-[#1e88e5] transition-colors mb-1">
                  {cityServiceTemplates[slug].name} in {location.name}
                </h3>
                <p className="text-[#1565c0] text-sm font-semibold flex items-center gap-1">
                  Learn more
                  <svg
                    viewBox="0 0 24 24"
                    className="w-3.5 h-3.5 fill-current"
                    aria-hidden="true"
                  >
                    <path d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z" />
                  </svg>
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── Services in This City ─────────────────────────────── */}
      <section
        className="py-16 bg-[#1a1a1a]"
        aria-labelledby="services-city-heading"
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2
            id="services-city-heading"
            className="text-3xl font-black text-[#f5f5f5] mb-3"
          >
            Services We Offer in{" "}
            <span className="text-amber-500">{location.name}</span>
          </h2>
          <p className="text-[#a0a0a0] mb-10">
            Ulloa Construction is based in Anaheim, Orange County. CSLB #1144906.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {allServiceSlugs.map((slug) => (
              <Link
                key={slug}
                href={`/services/${slug}`}
                className="bg-[#0f0f0f] border border-[#2a2a2a] hover:border-amber-500 rounded-xl p-5 group transition-all hover:shadow-[0_0_20px_rgba(21,101,192,0.15)]"
              >
                <h3 className="font-bold text-[#f5f5f5] group-hover:text-amber-400 transition-colors mb-1">
                  {allServiceNames[slug]}
                </h3>
                <p className="text-amber-500 text-sm font-semibold flex items-center gap-1">
                  Learn more
                  <svg
                    viewBox="0 0 24 24"
                    className="w-3.5 h-3.5 fill-current"
                    aria-hidden="true"
                  >
                    <path d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z" />
                  </svg>
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── Process ───────────────────────────────────────────── */}
      <ZigzagTimeline />

      {/* ── Why Ulloa ─────────────────────────────────────────── */}
      <section className="py-16 bg-[#0f0f0f]" aria-labelledby="why-loc-heading">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2
            id="why-loc-heading"
            className="text-3xl font-black text-[#f5f5f5] mb-10 text-center"
          >
            Why {location.name} Homeowners Choose{" "}
            <span className="text-amber-500">Ulloa Construction</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: "Local project planning",
                desc: `Serving ${location.name} and Orange County homeowners with written scopes and estimates.`,
                path: "M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z",
              },
              {
                title: "CSLB Licensed #1144906",
                desc: "Check license 1144906 with the California Contractors State License Board.",
                path: "M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm-2 16l-4-4 1.41-1.41L10 14.17l6.59-6.59L18 9l-8 8z",
              },
              {
                title: "Structural planning",
                desc: "Before removing walls, discuss load paths, engineering and inspection requirements.",
                path: "M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 14l-5-5 1.41-1.41L12 14.17l7.59-7.59L21 8l-9 9z",
              },
            ].map((card) => (
              <div
                key={card.title}
                className="bg-[#1a1a1a] rounded-2xl p-6 border border-[#2a2a2a] text-center"
              >
                <div className="flex justify-center mb-4">
                  <svg
                    viewBox="0 0 24 24"
                    className="w-7 h-7 fill-amber-500"
                    aria-hidden="true"
                  >
                    <path d={card.path} />
                  </svg>
                </div>
                <h3 className="font-bold text-[#f5f5f5] text-lg mb-2">
                  {card.title}
                </h3>
                <p className="text-[#a0a0a0] text-sm leading-relaxed">
                  {card.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Inline Estimate Form ──────────────────────────────── */}
      <InlineEstimateForm heading={`Get a Free Estimate in ${location.name}`} />

      {/* ── CTA Banner ────────────────────────────────────────── */}
      <section className="py-16 bg-[#1565c0]" aria-label="Call to action">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-3xl sm:text-4xl font-black text-white mb-4">
            Serving {location.name} &amp; Surrounding OC Communities
          </h2>
          <p className="text-white/80 mb-8 text-lg">
            Call (714) 487-1860 or fill out the form for a free, no-obligation
            estimate.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 bg-white hover:bg-[#f5f5f5] text-[#1565c0] font-bold px-8 py-4 rounded-xl transition-colors"
            >
              Get a Free Estimate
            </Link>
            <a
              href="tel:+17144871860"
              className="inline-flex items-center justify-center gap-2 border-2 border-white/70 hover:border-white text-white font-semibold px-8 py-4 rounded-xl transition-colors"
            >
              (714) 487-1860
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
