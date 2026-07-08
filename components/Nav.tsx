"use client";

import { useEffect, useState } from "react";

const LINKS = [
  {
    href: "#rooms",
    img: "/images/point3d.jpg",
    alt: "Deluxe king room",
    title: "Rooms & Suites",
    sub: "Great rooms, city & ocean views",
  },
  {
    href: "#dining",
    img: "/images/louis.jpg",
    alt: "Fine dining restaurant",
    title: "Fine Dining",
    sub: "Premium meals & private chefs",
  },
  {
    href: "#events",
    img: "/images/saile.jpg",
    alt: "Banquet spread in event hall",
    title: "Event Halls",
    sub: "Weddings, galas & summits",
  },
  {
    href: "#serenity",
    img: "/images/grace.jpg",
    alt: "Bathrobes in spa suite",
    title: "Serenity",
    sub: "Spa, stillness & slow mornings",
  },
];

export default function Nav() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <button
        className={`nav-pill${open ? " is-open" : ""}`}
        aria-expanded={open}
        aria-controls="menu"
        onClick={() => setOpen((v) => !v)}
      >
        <span className="nav-pill__brand">DELIOTTE</span>
        <span className="nav-pill__lines" aria-hidden="true">
          <i></i>
          <i></i>
        </span>
      </button>

      <nav className={`menu${open ? " is-open" : ""}`} id="menu" aria-hidden={!open}>
        <div className="menu__inner">
          <p className="menu__label">Deliotte Hotel &amp; Suites</p>
          <div className="menu__grid">
            {LINKS.map((l) => (
              <a key={l.href} className="menu-card" href={l.href} onClick={() => setOpen(false)}>
                <img src={l.img} alt={l.alt} loading="lazy" />
                <span className="menu-card__text">
                  <span className="menu-card__title">{l.title}</span>
                  <span className="menu-card__sub">{l.sub}</span>
                </span>
                <span className="menu-card__arrow" aria-hidden="true">
                  &rarr;
                </span>
              </a>
            ))}
          </div>
          <a className="menu__cta" href="#reserve" onClick={() => setOpen(false)}>
            Reserve your stay <span aria-hidden="true">&rarr;</span>
          </a>
        </div>
      </nav>
    </>
  );
}
