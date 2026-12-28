"use client";
import { ArrowUpRight, ArrowRight, ArrowLeft, ArrowDown } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const views = [
  [
    "gallery-2.jpg",
    "White kitchen with a glass-front beverage cabinet and built-in appliances",
  ],
  [
    "gallery-4.jpg",
    "Freestanding bath beside a stone shower and recessed niche",
  ],
  ["gallery-8.jpg", "Open kitchen with a chandelier above a wood table"],
];
export default function ProjectHero() {
  const [index, setIndex] = useState(0);
  return (
    <section className="feature" aria-label="Project photography">
      {index === 0 ? (
        <picture>
          <source
            type="image/avif"
            srcSet="/images/remodel/anaheim-hills-kitchen-1280.avif 1280w, /images/remodel/anaheim-hills-kitchen-1920.avif 1920w"
            sizes="100vw"
          />
          {/* Pre-encoded crops avoid a cold image transform on the first request. */}
          <img
            src="/images/gallery-2.jpg"
            width={2048}
            height={995}
            alt={views[0][1]}
            fetchPriority="high"
          />
        </picture>
      ) : (
        <Image
          src={"/images/" + views[index][0]}
          alt={views[index][1]}
          fill
          sizes="100vw"
          fetchPriority="high"
          loading="eager"
        />
      )}
      <div className="headline">
        <p className="kicker">Ulloa Construction · Anaheim, CA</p>
        <h1>
          General Contractor &amp; <br />
          Home Remodeling <br />
          <em>in Orange County, CA</em>
        </h1>
        <div className="actions">
          <a className="solid" href="#estimate">
            Plan a Consultation <span aria-hidden><ArrowUpRight className="link-arrow" strokeWidth={1.6} aria-hidden /></span>
          </a>
          <Link prefetch={false} className="line" href="/projects">
            View Projects
          </Link>
        </div>
      </div>
      <div className="edge">
        <a href="#transformations">
          <span aria-hidden><ArrowDown className="link-arrow" strokeWidth={1.6} aria-hidden /></span> Explore the process
        </a>
        <div>
          <span aria-live="polite">
            0{index + 1} <i /> 03
          </span>
          {[-1, 1].map((n) => (
            <button
              type="button"
              key={n}
              aria-label={
                n === 1 ? "Next project photo" : "Previous project photo"
              }
              onClick={() =>
                setIndex((index + n + views.length) % views.length)
              }
            >
              {n === 1 ? <ArrowRight className="link-arrow" strokeWidth={1.6} aria-hidden /> : <ArrowLeft className="link-arrow" strokeWidth={1.6} aria-hidden />}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
