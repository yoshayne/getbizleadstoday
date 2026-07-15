"use client";

import { useState } from "react";

const NAV_LINKS = [
  { label: "Home", href: "#" },
  { label: "About Us", href: "#" },
  { label: "Services", href: "#" },
  { label: "Industries We Serve", href: "#industries" },
  { label: "Testimonials", href: "#" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="header">
      <div className="wrap header-inner">
        <a className="brand" href="#" onClick={() => setOpen(false)}>
          <span className="brand-mark">
            <svg viewBox="0 0 32 32" fill="none">
              <path
                d="M20 7c-3.5-1.6-8-.9-8.6 2.6-.6 3.7 4.6 4.2 7.2 5.4 3 1.4 3.6 5.4-.4 6.8-2.8 1-5.9.2-7.4-1.1"
                stroke="#fff"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
              <path
                d="M14 24V10h3.6c4.4 0 7.4 2.6 7.4 7s-3 7-7.4 7H14z"
                stroke="#fff"
                strokeWidth="2.2"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          <span>
            <span className="brand-name">SIMPLY DEVINE</span>
            <span className="brand-sub" style={{ display: "block" }}>
              ENTERPRISES
            </span>
            <span className="brand-tag" style={{ display: "block" }}>
              WE ARE YOUR MARKETING SOURCE
            </span>
          </span>
        </a>

        <nav className="nav">
          {NAV_LINKS.map((link) => (
            <a key={link.label} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        <a className="btn-nav" href="#request">
          Get Leads
        </a>

        <button
          className="nav-toggle"
          aria-label="Menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round">
            <path d="M4 7h16M4 12h16M4 17h16" />
          </svg>
        </button>
      </div>

      <nav className={`mobile-nav${open ? " open" : ""}`}>
        {NAV_LINKS.map((link) => (
          <a key={link.label} href={link.href} onClick={() => setOpen(false)}>
            {link.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
