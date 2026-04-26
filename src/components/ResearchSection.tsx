"use client";
import Reveal from "./Reveal";

const RESEARCH = [
  {
    lab: "PICT Research Lab",
    title: "Zero-Shot Network Intrusion Detection",
    period: "Dec 2025 – Mar 2026",
    color: "var(--pink)",
    accent: "rgba(255,45,120,0.15)",
    border: "rgba(255,45,120,0.3)",
    icon: "🛡️",
    bullets: [
      "Developed a hybrid deep-learning pipeline (Autoencoder + XGBoost + HDBSCAN) to detect zero-shot cyber-attacks absent from training data; achieved F1 = 97.31%.",
      "Safety & Interpretability: Integrated SHAP with a natural-language generator to translate model decisions into human-readable justifications.",
    ],
    tags: ["Autoencoder", "XGBoost", "UMAP", "SHAP", "Interpretability", "AI Safety"],
    metric: { label: "F1 Score", value: "97.31%" },
  },
  {
    lab: "PICT Research Lab",
    title: "Privacy-Preserving NIDS in Federated Environments",
    period: "2025 – Present",
    color: "var(--cyan)",
    accent: "rgba(0,245,255,0.15)",
    border: "rgba(0,245,255,0.3)",
    icon: "🔐",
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
    icon: "🤟",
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
                      fontSize: "1.6rem",
                      flexShrink: 0,
                    }}
                  >
                    {r.icon}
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
