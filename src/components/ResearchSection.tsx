"use client";
import Reveal from "./Reveal";

const ShieldIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm0 4l6 2.67V11c0 3.88-2.62 7.44-6 8.93-3.38-1.49-6-5.05-6-8.93V7.67L12 5z"/></svg>
);
const LockIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z"/></svg>
);
const HandIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M21 7c0-1.38-1.12-2.5-2.5-2.5-.23 0-.46.03-.67.08C17.46 3.67 16.59 3 15.5 3c-.23 0-.45.04-.67.09A2.494 2.494 0 0 0 12.5 1.5c-.98 0-1.81.56-2.23 1.38L10 2.5C10 1.12 8.88 0 7.5 0S5 1.12 5 2.5v7.1c-.39-.28-.85-.45-1.34-.46A2.48 2.48 0 0 0 1.2 11.5l4.55 7.86c.34.59.97.97 1.64 1.06L13 21h.06c2.25 0 4.31-.95 5.81-2.61C20.21 16.87 21 14.67 21 12.33V7zm-2 5.33c0 1.77-.6 3.47-1.74 4.74-1.07 1.23-2.55 1.93-4.2 1.93l-5.54-.51-4.5-7.82c.05-.01.1-.01.15-.01.28.1.52.3.65.58l1.18 2.4V2.5c0-.28.22-.5.5-.5s.5.22.5.5v8h2V4.5c0-.28.22-.5.5-.5s.5.22.5.5V10h2V5.5c0-.28.22-.5.5-.5s.5.22.5.5V10h2V7c0-.28.22-.5.5-.5s.5.22.5.5v5.33z"/></svg>
);

const RESEARCH_ICONS: Record<string, React.ReactNode> = {
  shield: <ShieldIcon />,
  lock: <LockIcon />,
  hand: <HandIcon />,
};

const RESEARCH = [
  {
    lab: "PICT Research Lab",
    title: "Zero-Shot Network Intrusion Detection",
    period: "March 2026 – May 2026",
    color: "var(--pink)",
    accent: "rgba(255,45,120,0.15)",
    border: "rgba(255,45,120,0.3)",
    iconKey: "shield",
    bullets: [
      "Processed and analyzed 140,000+ data profiles through a PyTorch-based anomaly detection pipeline to identify zero-shot cyber-attacks.",
      "Engineered an evaluation pipeline using UMAP dimensionality reduction and HDBSCAN clustering, achieving an F1-score of 97.31% and contributing to a conference paper acceptance.",
      "Integrated SHAP explainability layer to translate high-dimensional latent anomaly embeddings into human-interpretable analyst justifications.",
    ],
    tags: ["PyTorch", "HDBSCAN", "UMAP", "Autoencoder", "SHAP", "Zero-Shot", "AI Safety"],
    metric: { label: "F1 Score", value: "97.31%" },
  },
  {
    lab: "PICT Research Lab",
    title: "Privacy-Preserving NIDS in Federated Environments",
    period: "2025 – Present",
    color: "var(--cyan)",
    accent: "rgba(0,245,255,0.15)",
    border: "rgba(0,245,255,0.3)",
    iconKey: "lock",
    bullets: [
      "Conducting comparative analysis of GRU and TCN for sequence-based anomaly detection in a Federated Learning framework.",
      "Evaluating non-IID data distribution effects on convergence and safety of decentralized intrusion detection.",
    ],
    tags: ["Federated Learning", "GRU", "TCN", "Anomaly Detection", "AI Safety"],
    metric: { label: "GRU Accuracy", value: "99.96%" },
  },
  {
    lab: "PICT Research Lab",
    title: "Indian Sign Language Interpreter",
    period: "June 2024 – June 2025",
    color: "var(--purple)",
    accent: "rgba(180,77,255,0.15)",
    border: "rgba(180,77,255,0.3)",
    iconKey: "hand",
    bullets: [
      "Built a real-time ISL interpreter using Computer Vision, NLP, and MediaPipe skeletal tracking for low-latency hand-pose classification.",
      "Targeting assistive tech designed to support 2M+ ISL users across India.",
    ],
    tags: ["OpenCV", "MediaPipe", "NLP", "Real-time", "Computer Vision"],
    metric: { label: "ISL Users Impacted", value: "2M+" },
  },
];

export default function ResearchSection() {
  return (
    <section
      id="research"
      style={{
        padding: "120px clamp(24px, 8vw, 120px)",
        position: "relative",
        background: "linear-gradient(180deg, transparent 0%, rgba(7,14,26,0.6) 50%, transparent 100%)",
      }}
    >
      <div style={{ maxWidth: "1000px", margin: "0 auto" }}>
        <Reveal>
          <span className="section-label">Academia</span>
          <h2 className="section-title">
            Research &{" "}
            <span className="gradient-text">Publications</span>
          </h2>
          <div className="divider" />
        </Reveal>

        <div style={{ display: "flex", flexDirection: "column", gap: "32px" }}>
          {RESEARCH.map((r, i) => (
            <Reveal key={i} delay={i * 150} direction={i % 2 === 0 ? "left" : "right"}>
              <div
                className="glass-card"
                style={{
                  padding: "36px",
                  transition: "all 0.3s ease",
                  cursor: "default",
                  position: "relative",
                  overflow: "hidden",
                }}
                onMouseEnter={(e) => {
                  const card = e.currentTarget;
                  card.style.borderColor = r.border;
                  card.style.transform = "translateY(-4px)";
                  card.style.boxShadow = `0 24px 64px rgba(0,0,0,0.5), 0 0 40px ${r.accent}`;
                }}
                onMouseLeave={(e) => {
                  const card = e.currentTarget;
                  card.style.borderColor = "rgba(0,245,255,0.25)";
                  card.style.transform = "translateY(0)";
                  card.style.boxShadow = "0 8px 32px rgba(0,0,0,0.6)";
                }}
              >
                {/* BG accent */}
                <div
                  style={{
                    position: "absolute",
                    top: 0,
                    right: 0,
                    width: "200px",
                    height: "200px",
                    background: `radial-gradient(circle, ${r.accent} 0%, transparent 70%)`,
                    pointerEvents: "none",
                  }}
                />

                <div
                  style={{
                    display: "flex",
                    gap: "24px",
                    alignItems: "flex-start",
                    position: "relative",
                    zIndex: 1,
                  }}
                >
                  {/* Icon */}
                  <div
                    style={{
                      width: "56px",
                      height: "56px",
                      borderRadius: "16px",
                      background: r.accent,
                      border: `1px solid ${r.border}`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: r.color,
                      flexShrink: 0,
                    }}
                  >
                    {RESEARCH_ICONS[r.iconKey]}
                  </div>

                  <div style={{ flex: 1 }}>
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
                        <div
                          style={{
                            fontFamily: "var(--font-mono)",
                            fontSize: "0.72rem",
                            color: r.color,
                            letterSpacing: "0.15em",
                            textTransform: "uppercase",
                            marginBottom: "6px",
                          }}
                        >
                          {r.lab}
                        </div>
                        <h3
                          style={{
                            fontSize: "1.3rem",
                            fontWeight: 700,
                            color: "var(--text-primary)",
                          }}
                        >
                          {r.title}
                        </h3>
                      </div>

                      {/* Metric badge */}
                      <div
                        style={{
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "center",
                          padding: "12px 20px",
                          background: r.accent,
                          border: `1px solid ${r.border}`,
                          borderRadius: "12px",
                          textAlign: "center",
                        }}
                      >
                        <span
                          style={{
                            fontFamily: "var(--font-mono)",
                            fontSize: "1.4rem",
                            fontWeight: 800,
                            color: r.color,
                          }}
                        >
                          {r.metric.value}
                        </span>
                        <span
                          style={{
                            fontFamily: "var(--font-mono)",
                            fontSize: "0.62rem",
                            color: "var(--text-muted)",
                            textTransform: "uppercase",
                            letterSpacing: "0.1em",
                          }}
                        >
                          {r.metric.label}
                        </span>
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
                      {r.bullets.map((b, j) => (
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
                              color: r.color,
                              flexShrink: 0,
                              fontFamily: "var(--font-mono)",
                              marginTop: "2px",
                            }}
                          >
                            ▸
                          </span>
                          {b}
                        </li>
                      ))}
                    </ul>

                    {/* Tags + Period */}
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
                        {r.tags.map((t) => (
                          <span
                            key={t}
                            className="tag"
                            style={{
                              background: r.accent,
                              borderColor: r.border,
                              color: r.color,
                            }}
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                      <span
                        style={{
                          fontFamily: "var(--font-mono)",
                          fontSize: "0.75rem",
                          color: "var(--text-muted)",
                        }}
                      >
                        {r.period}
                      </span>
                    </div>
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
