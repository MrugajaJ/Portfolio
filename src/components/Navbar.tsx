"use client";
import { useEffect, useState } from "react";

const NAV_LINKS = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#research", label: "Research" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      const sections = NAV_LINKS.map((l) => l.href.replace("#", ""));
      for (const id of [...sections].reverse()) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 200) {
          setActive(id);
          break;
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMenuOpen(false);
    const id = href.replace("#", "");
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <nav
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 1000,
          padding: "0 clamp(24px, 5vw, 64px)",
          height: "72px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          transition: "all 0.3s ease",
          background: scrolled
            ? "rgba(4, 8, 18, 0.92)"
            : "transparent",
          backdropFilter: scrolled ? "blur(20px)" : "none",
          borderBottom: scrolled
            ? "1px solid rgba(0, 245, 255, 0.12)"
            : "none",
        }}
      >
        {/* Logo */}
        <a
          href="#home"
          onClick={(e) => { e.preventDefault(); handleNavClick("#home"); }}
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "1.1rem",
            fontWeight: 700,
            textDecoration: "none",
            display: "flex",
            alignItems: "center",
            gap: "8px",
          }}
        >
          <img
            src="/flower.png"
            alt="Flower Logo"
            style={{
              width: "32px",
              height: "32px",
              objectFit: "cover",
              borderRadius: "8px",
              border: "1px solid rgba(0, 245, 255, 0.3)",
              boxShadow: "0 0 8px rgba(0, 245, 255, 0.15)",
            }}
          />
          <span className="gradient-text">mrugaja.dev</span>
        </a>

        {/* Desktop Links */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "4px",
          }}
          className="desktop-nav"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.78rem",
                fontWeight: 500,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color:
                  active === link.href.replace("#", "")
                    ? "var(--cyan)"
                    : "var(--text-secondary)",
                textDecoration: "none",
                padding: "6px 14px",
                borderRadius: "6px",
                transition: "all 0.2s",
                background:
                  active === link.href.replace("#", "")
                    ? "var(--cyan-dim)"
                    : "transparent",
                border: active === link.href.replace("#", "")
                  ? "1px solid rgba(0,245,255,0.2)"
                  : "1px solid transparent",
              }}
            >
              {link.label}
            </a>
          ))}

          <a
            href="/Resume_MrugajaNitinJoshi_AI.pdf"
            target="_blank"
            rel="noreferrer"
            className="btn-primary"
            style={{ marginLeft: "16px", fontSize: "0.72rem", padding: "8px 20px" }}
          >
            Resume ↗
          </a>
        </div>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          style={{
            display: "none",
            background: "none",
            border: "none",
            color: "var(--cyan)",
            fontSize: "1.4rem",
            cursor: "none",
          }}
          className="mobile-menu-btn"
          aria-label="Toggle menu"
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </nav>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <div
          style={{
            position: "fixed",
            top: "72px",
            left: 0,
            right: 0,
            zIndex: 999,
            background: "rgba(4, 8, 18, 0.97)",
            backdropFilter: "blur(20px)",
            borderBottom: "1px solid rgba(0,245,255,0.15)",
            padding: "16px 24px 24px",
            display: "flex",
            flexDirection: "column",
            gap: "4px",
          }}
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.9rem",
                color: active === link.href.replace("#", "") ? "var(--cyan)" : "var(--text-secondary)",
                textDecoration: "none",
                padding: "12px 16px",
                borderRadius: "8px",
                background: active === link.href.replace("#", "") ? "var(--cyan-dim)" : "transparent",
                transition: "all 0.2s",
              }}
            >
              {link.label}
            </a>
          ))}
          <a
            href="/Resume_MrugajaNitinJoshi_AI.pdf"
            target="_blank"
            rel="noreferrer"
            className="btn-primary"
            style={{ marginTop: "12px", textAlign: "center", justifyContent: "center", fontSize: "0.85rem", display: "flex" }}
          >
            Resume ↗
          </a>
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: block !important; }
        }
      `}</style>
    </>
  );
}
