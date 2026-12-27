"use client";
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
      <Image
        src={"/images/" + views[index][0]}
        alt={views[index][1]}
        fill
        sizes="100vw"
        preload={index === 0}
        loading={index === 0 ? undefined : "eager"}
      />
      <div className="headline">
        <p className="kicker">Residential construction &amp; remodeling</p>
        <h1>
          Home remodeling
          <br />
          <em>in Orange County</em>
        </h1>
        <div className="actions">
          <a className="solid" href="#estimate">
            Plan a Consultation <span aria-hidden>↗</span>
          </a>
          <Link className="line" href="/projects">
            View Projects
          </Link>
        </div>
      </div>
      <div className="edge">
        <a href="#transformations">
          <span aria-hidden>↓</span> Explore the process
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
              {n === 1 ? "→" : "←"}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
