"use client";
import React, { useEffect, useState } from "react";

export default function JournalNavbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      style={{
        position: "sticky",
        top: 0,
        zIndex: 100,
        background: scrolled ? "rgba(244, 241, 234, 0.95)" : "var(--bg-paper)",
        backdropFilter: scrolled ? "blur(8px)" : "none",
        borderBottom: "1px solid var(--border-rule)",
        transition: "background 0.2s ease",
      }}
    >
      <div
        className="distill-container"
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          height: "52px",
          fontFamily: "var(--font-mono)",
          fontSize: "0.74rem",
        }}
      >
        {/* Masthead */}
        <a
          href="#"
          style={{
            fontWeight: 700,
            textDecoration: "none",
            color: "var(--text-ink)",
            display: "flex",
            alignItems: "center",
            gap: "8px",
          }}
        >
          <span style={{ color: "var(--accent-orange)" }}>■</span>
          <span>MRUGAJA JOSHI</span>
          <span style={{ color: "var(--text-faint)", fontWeight: 400 }}>/ RESEARCH NOTEBOOK</span>
        </a>

        {/* Desktop jump links */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "20px",
          }}
          className="journal-nav-links"
        >
          <a href="#experience" style={{ color: "var(--text-muted)", textDecoration: "none" }}>
            § 1. Experience
          </a>
          <a href="#selected-works" style={{ color: "var(--text-muted)", textDecoration: "none" }}>
            § 2. Works
          </a>
          <a href="#lab-notes" style={{ color: "var(--text-muted)", textDecoration: "none" }}>
            § 3. Lab Notes
          </a>
          <a href="#research" style={{ color: "var(--text-muted)", textDecoration: "none" }}>
            § 4. Research
          </a>
          <a href="#playground" style={{ color: "var(--text-muted)", textDecoration: "none" }}>
            § 5. Visualizer
          </a>
          <a href="#contact" style={{ color: "var(--text-muted)", textDecoration: "none" }}>
            Contact
          </a>
          <a
            href="/Resume_MrugajaNitinJoshi_AI.pdf"
            target="_blank"
            rel="noreferrer"
            style={{
              color: "var(--accent-orange)",
              fontWeight: 600,
              textDecoration: "none",
              border: "1px solid var(--accent-orange-border)",
              padding: "4px 8px",
              background: "var(--accent-orange-wash)",
            }}
          >
            PDF Resume ↗
          </a>
        </div>
      </div>

      <style>{`
        @media (max-width: 860px) {
          .journal-nav-links {
            display: none !important;
          }
        }
      `}</style>
    </nav>
  );
}
