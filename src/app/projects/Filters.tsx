"use client";
import { useState, type ReactNode } from "react";
import { services, type Category } from "@/lib/projectCategories";

export default function Filters({
  cards,
}: {
  cards: { id: string; category: Category; content: ReactNode }[];
}) {
  const [choice, setChoice] = useState<Category | "All">("All");
  const shown = cards.filter((c) => choice === "All" || c.category === choice);
  return (
    <>
      <div className="folio-filters" role="group" aria-label="Filter projects">
        {(["All", ...Object.keys(services)] as (Category | "All")[]).map(
          (k) => (
            <button
              key={k}
              type="button"
              aria-pressed={choice === k}
              onClick={() => setChoice(k)}
            >
              {k}
            </button>
          ),
        )}
      </div>
      <span className="sr-only" role="status">
        {shown.length} projects
      </span>
      <div className="folio-grid">
        {shown.map((c) => (
          <article key={c.id} id={c.id}>
            {c.content}
          </article>
        ))}
      </div>
      {!shown.length && choice !== "All" && (
        <p className="folio-empty">
          No published projects in this category yet.{" "}
          <a className="line" href={"/services/" + services[choice]}>
            Explore {choice}
          </a>
        </p>
      )}
    </>
  );
}
