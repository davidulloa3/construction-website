"use client";
import { useState } from "react";
import Image from "next/image";
export default function Comparison({
  before,
  after,
}: {
  before: { src: string; alt: string };
  after: { src: string; alt: string };
}) {
  const [value, setValue] = useState(50);
  return (
    <figure className="folio-compare">
      <div>
        <Image {...after} fill sizes="90vw" />
        <Image
          {...before}
          fill
          sizes="90vw"
          style={{ clipPath: `inset(0 ${100 - value}% 0 0)` }}
        />
      </div>
      <figcaption>
        Before{" "}
        <input
          aria-label="Before photo visible"
          type="range"
          value={value}
          aria-valuetext={value + " percent before"}
          onChange={(e) => setValue(+e.target.value)}
        />{" "}
        After
      </figcaption>
    </figure>
  );
}
