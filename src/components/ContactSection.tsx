"use client";
import Reveal from "./Reveal";

export default function ContactSection() {
  return (
    <section
      id="contact"
      style={{
        padding: "120px clamp(24px, 8vw, 120px)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "radial-gradient(ellipse at center, rgba(0,245,255,0.04) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: "600px",
          height: "600px",
          border: "1px solid rgba(0,245,255,0.04)",
          borderRadius: "50%",
          pointerEvents: "none",
        }}
      />

      <div style={{ maxWidth: "800px", margin: "0 auto", position: "relative", zIndex: 1, textAlign: "center" }}>
        <Reveal>
          <span className="section-label" style={{ justifyContent: "center" }}>
            Let&apos;s Connect
          </span>
          <h2 className="section-title">
            Open to{" "}
            <span className="gradient-text">Collaborate</span>
          </h2>
          <div className="divider" style={{ margin: "0 auto 32px" }} />
        </Reveal>

        <Reveal delay={100}>
          <p
            style={{
              fontSize: "1.1rem",
              color: "var(--text-secondary)",
              lineHeight: 1.8,
              maxWidth: "560px",
              margin: "0 auto 48px",
            }}
          >
            I&apos;m actively looking for opportunities in AI/ML, backend engineering, and research.
            Whether you have a role, a project idea, or just want to geek out about systems —
            my inbox is open.
          </p>
        </Reveal>

        <Reveal delay={200}>
          <a
            href="mailto:joshimrugaja.1184@gmail.com"
            className="btn-primary"
            style={{
              display: "inline-flex",
              fontSize: "1rem",
              padding: "16px 40px",
              marginBottom: "48px",
            }}
          >
            Say Hello
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
              <polyline points="22,6 12,13 2,6" />
            </svg>
          </a>
        </Reveal>

        {/* Contact links grid */}
        <Reveal delay={300}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
              gap: "16px",
              marginBottom: "64px",
            }}
          >
            {[
              {
                icon: "📧",
                label: "Email",
                value: "joshimrugaja.1184@gmail.com",
                href: "mailto:joshimrugaja.1184@gmail.com",
                color: "var(--cyan)",
              },
              {
                icon: "📱",
                label: "Phone",
                value: "+91 83909 92073",
                href: "tel:+918390992073",
                color: "var(--purple)",
              },
              {
                icon: "💼",
                label: "LinkedIn",
                value: "Connect with me",
                href: "https://linkedin.com",
                color: "var(--pink)",
              },
              {
                icon: "🐙",
                label: "GitHub",
                value: "See my code",
                href: "https://github.com",
                color: "var(--green)",
              },
              {
                icon: "⚡",
                label: "LeetCode",
                value: "600+ problems",
                href: "https://leetcode.com",
                color: "var(--orange)",
              },
              {
                icon: "📍",
                label: "Location",
                value: "Pune, India",
                href: "#",
                color: "var(--cyan)",
              },
            ].map((item) => (
              <a
                key={item.label}
                href={item.href}
                target={item.href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "8px",
                  padding: "20px 24px",
                  background: "var(--bg-glass)",
                  border: "1px solid rgba(255,255,255,0.07)",
                  borderRadius: "14px",
                  textDecoration: "none",
                  backdropFilter: "blur(12px)",
                  transition: "all 0.25s ease",
                  textAlign: "left",
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget;
                  el.style.borderColor = item.color + "60";
                  el.style.transform = "translateY(-4px)";
                  el.style.boxShadow = `0 16px 40px rgba(0,0,0,0.4), 0 0 30px ${item.color}15`;
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget;
                  el.style.borderColor = "rgba(255,255,255,0.07)";
                  el.style.transform = "translateY(0)";
                  el.style.boxShadow = "none";
                }}
              >
                <span style={{ fontSize: "1.3rem" }}>{item.icon}</span>
                <div>
                  <div
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: "0.68rem",
                      color: "var(--text-muted)",
                      letterSpacing: "0.12em",
                      textTransform: "uppercase",
                      marginBottom: "3px",
                    }}
                  >
                    {item.label}
                  </div>
                  <div
                    style={{
                      fontSize: "0.85rem",
                      color: item.color,
                      fontWeight: 500,
                      wordBreak: "break-all",
                    }}
                  >
                    {item.value}
                  </div>
                </div>
              </a>
            ))}
          </div>
        </Reveal>

        {/* Footer divider */}
        <Reveal delay={400}>
          <div
            style={{
              borderTop: "1px solid rgba(255,255,255,0.06)",
              paddingTop: "32px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: "12px",
            }}
          >
            <span
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.8rem",
                color: "var(--text-muted)",
              }}
            >
              Designed & built by{" "}
              <span style={{ color: "var(--cyan)" }}>Mrugaja Joshi</span>
            </span>
            <span
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.8rem",
                color: "var(--text-muted)",
              }}
            >
              PICT Pune · ECE · 2027
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
