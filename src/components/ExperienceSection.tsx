"use client";
import Reveal from "./Reveal";

const LeafIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M17 8C8 10 5.9 16.17 3.82 21.34L5.71 22l1-2.3A4.49 4.49 0 0 0 8 20c9 0 12-8 12-8-1 4-6 6-8 6-2.68 0-4.5-1.5-4.5-1.5C9 10.5 17 8 17 8z"/></svg>
);
const BoltIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M7 2v11h3v9l7-12h-4l4-8z"/></svg>
);

const EXP_ICONS: Record<string, React.ReactNode> = {
  leaf: <LeafIcon />,
  bolt: <BoltIcon />,
};

const EXPERIENCE = [
  {
    company: "Terrasun Technologies",
    role: "Founding Software Development Intern",
    period: "February 2026",
    type: "Internship",
    color: "var(--cyan)",
    bullets: [
      "Served as founding SDE intern from day 0, architecting a Spring Boot/PostgreSQL pipeline that processed 10⁶ daily events with a multi-tenant schema.",
      "Engineered an agro-traceability RAG system using a Graph Database and LangGraph to orchestrate complex document parsing and web-retrieval for high-accuracy reasoning.",
    ],
    tags: ["Spring Boot", "PostgreSQL", "LangGraph", "Graph DB", "RAG", "Multi-tenant"],
    iconKey: "leaf",
  },
  {
    company: "PICT ECE",
    role: "Software Development Intern",
    period: "March 2025",
    type: "Certificate | Proof of Work",
    color: "var(--purple)",
    bullets: [
      "Engineered a constraint-optimization engine (4,960+ variables, 800+ constraints) with Google OR-Tools.",
      "Implemented graph-symmetry reduction to prune equivalent search states, cutting schedule generation to 0.8 s — skills directly applicable to automated circuit discovery in LLMs.",
    ],
    tags: ["Google OR-Tools", "Constraint Optimization", "Graph Theory", "Python", "LLMs"],
    iconKey: "bolt",
  },
];

export default function ExperienceSection() {
  return (
    <section
      id="experience"
      style={{
        padding: "120px clamp(24px, 8vw, 120px)",
        position: "relative",
      }}
    >
      {/* Background accent */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          right: 0,
          width: "300px",
          height: "400px",
          background:
            "radial-gradient(circle, rgba(0,245,255,0.05) 0%, transparent 70%)",
          transform: "translateY(-50%)",
          pointerEvents: "none",
        }}
      />

      <div style={{ maxWidth: "1000px", margin: "0 auto", position: "relative", zIndex: 1 }}>
        <Reveal>
          <span className="section-label">Career Path</span>
          <h2 className="section-title">
            Where I&apos;ve{" "}
            <span className="gradient-text">Built</span>
          </h2>
          <div className="divider" />
        </Reveal>

        <div style={{ position: "relative" }}>
          {/* Timeline line */}
          <div
            style={{
              position: "absolute",
              left: "22px",
              top: "24px",
              bottom: "24px",
              width: "1px",
              background:
                "linear-gradient(to bottom, var(--cyan), var(--purple), transparent)",
              opacity: 0.3,
            }}
          />

          <div style={{ display: "flex", flexDirection: "column", gap: "40px" }}>
            {EXPERIENCE.map((exp, i) => (
              <Reveal key={i} delay={i * 150}>
                <div style={{ display: "flex", gap: "32px", alignItems: "flex-start" }}>
                  {/* Icon/dot */}
                  <div
                    style={{
                      width: "44px",
                      height: "44px",
                      borderRadius: "12px",
                      background: "var(--bg-glass)",
                      border: `1px solid ${exp.color}40`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: exp.color,
                      flexShrink: 0,
                      boxShadow: `0 0 20px ${exp.color}20`,
                      backdropFilter: "blur(8px)",
                    }}
                  >
                    {EXP_ICONS[exp.iconKey]}
                  </div>

                  {/* Content */}
                  <div
                    className="glass-card"
                    style={{
                      flex: 1,
                      padding: "28px 32px",
                      transition: "all 0.3s ease",
                      cursor: "default",
                    }}
                    onMouseEnter={(e) => {
                      const card = e.currentTarget;
                      card.style.transform = "translateX(6px)";
                      card.style.borderColor = exp.color + "60";
                      card.style.boxShadow = `0 16px 48px rgba(0,0,0,0.5), 0 0 40px ${exp.color}15`;
                    }}
                    onMouseLeave={(e) => {
                      const card = e.currentTarget;
                      card.style.transform = "translateX(0)";
                      card.style.borderColor = "rgba(0,245,255,0.25)";
                      card.style.boxShadow = "0 8px 32px rgba(0,0,0,0.6)";
                    }}
                  >
                    {/* Header */}
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "flex-start",
                        flexWrap: "wrap",
                        gap: "12px",
                        marginBottom: "16px",
                      }}
                    >
                      <div>
                        <h3
                          style={{
                            fontSize: "1.25rem",
                            fontWeight: 700,
                            color: "var(--text-primary)",
                            marginBottom: "4px",
                          }}
                        >
                          {exp.role}
                        </h3>
                        <div
                          style={{
                            fontFamily: "var(--font-mono)",
                            fontSize: "0.85rem",
                            color: exp.color,
                            fontWeight: 600,
                          }}
                        >
                          {exp.company}
                        </div>
                      </div>
                      <div style={{ textAlign: "right" }}>
                        <div
                          className="tag"
                          style={{
                            background: `${exp.color}15`,
                            borderColor: `${exp.color}40`,
                            color: exp.color,
                          }}
                        >
                          {exp.period}
                        </div>
                        <div
                          style={{
                            fontFamily: "var(--font-mono)",
                            fontSize: "0.7rem",
                            color: "var(--text-muted)",
                            marginTop: "6px",
                          }}
                        >
                          {exp.type}
                        </div>
                      </div>
                    </div>

                    {/* Bullets */}
                    <ul
                      style={{
                        listStyle: "none",
                        marginBottom: "20px",
                        display: "flex",
                        flexDirection: "column",
                        gap: "10px",
                      }}
                    >
                      {exp.bullets.map((b, j) => (
                        <li
                          key={j}
                          style={{
                            display: "flex",
                            gap: "12px",
                            color: "var(--text-secondary)",
                            fontSize: "0.95rem",
                            lineHeight: 1.7,
                          }}
                        >
                          <span
                            style={{
                              color: exp.color,
                              marginTop: "2px",
                              flexShrink: 0,
                              fontFamily: "var(--font-mono)",
                            }}
                          >
                            ▸
                          </span>
                          {b}
                        </li>
                      ))}
                    </ul>

                    {/* Tags */}
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                      {exp.tags.map((t) => (
                        <span key={t} className="tag">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
