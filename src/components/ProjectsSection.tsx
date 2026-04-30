"use client";
import Reveal from "./Reveal";

const BrainIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M13 3c-4.42 0-8 3.58-8 8 0 1.39.36 2.69.97 3.83L4 16.79V21h4.21l1.96-1.97C11.31 19.64 12.61 20 14 20c4.42 0 8-3.58 8-8v-1c0-4.42-3.58-8-9-8zm5 9c0 2.76-2.24 5-5 5-.64 0-1.26-.12-1.83-.33l-.75.76H9v-1.97l.79-.79C9.55 14.1 9.5 13.55 9.5 13c0-2.76 1.12-5 2.5-5 .87 0 1.5.67 1.5 1.5S13.37 11 12.5 11c-.28 0-.5.22-.5.5s.22.5.5.5c1.38 0 2.5-1.12 2.5-2.5 0-.46-.13-.9-.33-1.28C16.7 8.94 18 10.84 18 12z"/></svg>
);
const PlantIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M17 8C8 10 5.9 16.17 3.82 21.34L5.71 22l1-2.3A4.49 4.49 0 0 0 8 20c9 0 12-8 12-8-1 4-6 6-8 6-2.68 0-4.5-1.5-4.5-1.5C9 10.5 17 8 17 8z"/></svg>
);

const PROJECT_ICONS: Record<string, React.ReactNode> = {
  brain: <BrainIcon />,
  plant: <PlantIcon />,
};

const PROJECTS = [
  {
    title: "MyMindSpace",
    subtitle: "Mental Wellness Platform",
    badge: "Google GenAI Hackathon",
    period: "September 2025",
    color: "var(--cyan)",
    accent: "rgba(0,245,255,0.1)",
    border: "rgba(0,245,255,0.3)",
    iconKey: "brain",
    description:
      "A multimodal meditation engine that dynamically generates structured scripts based on real-time user inputs, integrated with low-latency STT/TTS pipeline.",
    bullets: [
      "Engineered a multimodal meditation engine using LLMs that generates structured scripts based on real-time user wellness inputs.",
      "Architected orchestration pipeline integrating AssemblyAI (STT) and Orpheus (TTS) for seamless conversational UX.",
    ],
    tags: ["LLM", "AssemblyAI", "Orpheus TTS", "GenAI", "Multimodal"],
    links: [{ label: "Proof of Work", href: "#" }],
    featured: true,
  },
  {
    title: "Agrivision",
    subtitle: "Weather Intelligence for Farmers",
    badge: "Hackathon Project",
    period: "February 2025",
    color: "var(--purple)",
    accent: "rgba(180,77,255,0.1)",
    border: "rgba(180,77,255,0.3)",
    iconKey: "plant",
    description:
      "A hybrid ML pipeline using XGBoost and satellite data to deliver actionable weather insights and predictions for farmers.",
    bullets: [
      "Built hybrid ML pipeline using XGBoost and feature-engineered satellite data to model 86+ environmental variables.",
      "Developed a scalable inference workflow and dashboard delivering interpretable weather insights for farmers.",
    ],
    tags: ["XGBoost", "Satellite Data", "ML Pipeline", "Dashboard", "Python"],
    links: [],
    featured: false,
  },
];

export default function ProjectsSection() {
  return (
    <section
      id="projects"
      style={{
        padding: "120px clamp(24px, 8vw, 120px)",
        position: "relative",
      }}
    >
      {/* Background orb */}
      <div
        style={{
          position: "absolute",
          top: "30%",
          left: "-100px",
          width: "400px",
          height: "400px",
          background: "radial-gradient(circle, rgba(180,77,255,0.08) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <div style={{ maxWidth: "1000px", margin: "0 auto", position: "relative", zIndex: 1 }}>
        <Reveal>
          <span className="section-label">Portfolio</span>
          <h2 className="section-title">
            Things I&apos;ve{" "}
            <span className="gradient-text">Shipped</span>
          </h2>
          <div className="divider" />
        </Reveal>

        <div style={{ display: "flex", flexDirection: "column", gap: "32px" }}>
          {PROJECTS.map((proj, i) => (
            <Reveal key={i} delay={i * 150}>
              <div
                className="glass-card"
                style={{
                  padding: "0",
                  overflow: "hidden",
                  transition: "all 0.3s ease",
                  cursor: "default",
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget;
                  el.style.transform = "translateY(-6px)";
                  el.style.borderColor = proj.border;
                  el.style.boxShadow = `0 24px 64px rgba(0,0,0,0.5), 0 0 60px ${proj.accent}`;
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget;
                  el.style.transform = "translateY(0)";
                  el.style.borderColor = "rgba(0,245,255,0.25)";
                  el.style.boxShadow = "0 8px 32px rgba(0,0,0,0.6)";
                }}
              >
                {/* Top accent bar */}
                <div
                  style={{
                    height: "3px",
                    background: `linear-gradient(90deg, ${proj.color}, transparent)`,
                  }}
                />

                <div style={{ padding: "32px 36px" }}>
                  {/* Header row */}
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "flex-start",
                      flexWrap: "wrap",
                      gap: "16px",
                      marginBottom: "20px",
                    }}
                  >
                    <div style={{ display: "flex", gap: "16px", alignItems: "flex-start" }}>
                      {/* SVG icon */}
                      <div
                        style={{
                          width: "52px",
                          height: "52px",
                          background: proj.accent,
                          border: `1px solid ${proj.border}`,
                          borderRadius: "14px",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: proj.color,
                          flexShrink: 0,
                        }}
                      >
                        {PROJECT_ICONS[proj.iconKey]}
                      </div>
                      <div>
                        {proj.featured && (
                          <div
                            style={{
                              fontFamily: "var(--font-mono)",
                              fontSize: "0.65rem",
                              color: proj.color,
                              letterSpacing: "0.15em",
                              textTransform: "uppercase",
                              marginBottom: "4px",
                            }}
                          >
                            ★ Featured Project
                          </div>
                        )}
                        <h3
                          style={{
                            fontSize: "1.4rem",
                            fontWeight: 800,
                            color: "var(--text-primary)",
                            lineHeight: 1.2,
                          }}
                        >
                          {proj.title}
                        </h3>
                        <div
                          style={{
                            fontFamily: "var(--font-mono)",
                            fontSize: "0.8rem",
                            color: proj.color,
                            marginTop: "2px",
                          }}
                        >
                          {proj.subtitle}
                        </div>
                      </div>
                    </div>

                    <div style={{ display: "flex", flexDirection: "column", gap: "6px", alignItems: "flex-end" }}>
                      <span
                        className="tag"
                        style={{
                          background: proj.accent,
                          borderColor: proj.border,
                          color: proj.color,
                        }}
                      >
                        {proj.badge}
                      </span>
                      <span
                        style={{
                          fontFamily: "var(--font-mono)",
                          fontSize: "0.72rem",
                          color: "var(--text-muted)",
                        }}
                      >
                        {proj.period}
                      </span>
                    </div>
                  </div>

                  {/* Description */}
                  <p
                    style={{
                      color: "var(--text-secondary)",
                      fontSize: "0.95rem",
                      lineHeight: 1.7,
                      marginBottom: "16px",
                      borderLeft: `2px solid ${proj.color}40`,
                      paddingLeft: "16px",
                    }}
                  >
                    {proj.description}
                  </p>

                  {/* Bullets */}
                  <ul
                    style={{
                      listStyle: "none",
                      marginBottom: "24px",
                      display: "flex",
                      flexDirection: "column",
                      gap: "8px",
                    }}
                  >
                    {proj.bullets.map((b, j) => (
                      <li
                        key={j}
                        style={{
                          display: "flex",
                          gap: "12px",
                          color: "var(--text-secondary)",
                          fontSize: "0.9rem",
                          lineHeight: 1.7,
                        }}
                      >
                        <span style={{ color: proj.color, flexShrink: 0, fontFamily: "var(--font-mono)", marginTop: "3px" }}>
                          ▸
                        </span>
                        {b}
                      </li>
                    ))}
                  </ul>

                  {/* Bottom row: tags + links */}
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      flexWrap: "wrap",
                      gap: "12px",
                    }}
                  >
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                      {proj.tags.map((t) => (
                        <span key={t} className="tag">
                          {t}
                        </span>
                      ))}
                    </div>
                    {proj.links.length > 0 && (
                      <div style={{ display: "flex", gap: "12px" }}>
                        {proj.links.map((link) => (
                          <a
                            key={link.label}
                            href={link.href}
                            style={{
                              fontFamily: "var(--font-mono)",
                              fontSize: "0.78rem",
                              color: proj.color,
                              textDecoration: "none",
                              display: "flex",
                              alignItems: "center",
                              gap: "6px",
                              padding: "6px 14px",
                              border: `1px solid ${proj.border}`,
                              borderRadius: "6px",
                              background: proj.accent,
                              transition: "all 0.2s",
                            }}
                          >
                            {link.label} ↗
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
