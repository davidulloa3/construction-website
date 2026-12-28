"use client";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";

const services = [
  ["Kitchen remodeling", "kitchen-remodeling"],
  ["Bathroom remodeling", "bathroom-remodeling"],
  ["Full-home remodeling", "interior-remodeling"],
  ["ADU construction", "adu-construction"],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const menu = useRef<HTMLDetailsElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  function close() {
    setOpen(false);
    if (menu.current) menu.current.open = false;
  }
  return (
    <header
      className="mast"
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) close();
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          if (menu.current?.open) {
            menu.current.open = false;
            menu.current.querySelector("summary")?.focus();
          } else {
            close();
            toggle.current?.focus();
          }
        }
      }}
    >
      <Link prefetch={false} href="/" className="brand" onClick={close}>
        <Image
          src="/story/roof.png"
          alt=""
          width={70}
          height={29}
          unoptimized
        />
        <span>
          ULLOA<small>CONSTRUCTION</small>
        </span>
      </Link>
      <button
        type="button"
        ref={toggle}
        className="toggle"
        aria-controls="navigation"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        {open ? "Close" : "Menu"}
        <svg
          width="22"
          height="22"
          viewBox="0 0 22 22"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          aria-hidden="true"
        >
          <path d={open ? "M4 4l14 14M18 4L4 18" : "M1 5h20M1 11h20M1 17h20"} />
        </svg>
      </button>
      <nav aria-label="Primary" id="navigation" data-open={open}>
        <Link className="mobile-home" prefetch={false} href="/" onClick={close}>
          Home
        </Link>
        <details ref={menu}>
          <summary>
            Services <span aria-hidden>⌄</span>
          </summary>
          <div>
            {services.map(([label, path]) => (
              <Link
                prefetch={false}
                key={path}
                href={"/services/" + path}
                onClick={close}
              >
                {label}
              </Link>
            ))}
            <Link prefetch={false} href="/services" onClick={close}>
              All services <ArrowRight className="link-arrow" strokeWidth={1.6} aria-hidden />
            </Link>
          </div>
        </details>
        {Object.entries({
          projects: "Projects",
          about: "About",
          locations: "Service Areas",
          blog: "Journal",
          contact: "Contact",
        }).map(([path, label]) => (
          <Link prefetch={false} key={path} href={"/" + path} onClick={close}>
            {label}
          </Link>
        ))}
      </nav>
      <Link prefetch={false} className="solid" href="/contact" onClick={close}>
        Free Estimate <span aria-hidden><ArrowUpRight className="link-arrow" strokeWidth={1.6} aria-hidden /></span>
      </Link>
    </header>
  );
}
