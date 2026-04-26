"use client";
import { useState, useEffect } from "react";
import Reveal from "./Reveal";

const SKILL_CATEGORIES = [
  {
    label: "Languages",
    icon: "{ }",
    color: "var(--cyan)",
    accent: "rgba(0,245,255,0.1)",
    skills: [
      { name: "Java", level: 95, note: "600+ DSA problems" },
      { name: "Python", level: 92 },
      { name: "C++", level: 85 },
      { name: "JavaScript", level: 80 },
      { name: "SQL", level: 78 },
      { name: "C", level: 70 },
    ],
  },
  {
    label: "AI / ML",
    icon: "🤖",
    color: "var(--purple)",
    accent: "rgba(180,77,255,0.1)",
    skills: [
      { name: "TensorFlow", level: 88 },
      { name: "PyTorch", level: 85 },
      { name: "OpenCV", level: 87 },
      { name: "MediaPipe", level: 82 },
      { name: "HuggingFace", level: 80 },
      { name: "Scikit-learn", level: 85 },
    ],
  },
  {
    label: "Backend & Cloud",
    icon: "☁️",
    color: "var(--pink)",
    accent: "rgba(255,45,120,0.1)",
    skills: [
      { name: "Spring Boot", level: 83 },
      { name: "GCP", level: 78 },
      { name: "Docker", level: 80 },
      { name: "Kubernetes", level: 72 },
      { name: "ETL Pipelines", level: 75 },
      { name: "PostgreSQL", level: 82 },
    ],
  },
  {
    label: "Databases",
    icon: "🗄️",
    color: "var(--green)",
    accent: "rgba(57,255,20,0.08)",
    skills: [
      { name: "MySQL", level: 85 },
      { name: "MongoDB", level: 80 },
      { name: "Firebase", level: 78 },
      { name: "PostgreSQL", level: 82 },
      { name: "Graph DB", level: 72 },
      { name: "Redis", level: 65 },
    ],
  },
  {
    label: "Tools",
    icon: "🛠️",
    color: "var(--orange)",
    accent: "rgba(255,107,43,0.1)",
    skills: [
      { name: "Git / GitHub", level: 92 },
      { name: "Tableau", level: 80 },
      { name: "NumPy / Pandas", level: 90 },
      { name: "Google OR-Tools", level: 78 },
      { name: "Jira / Confluence", level: 75 },
      { name: "LangGraph", level: 77 },
    ],
  },
];

function SkillBar({ name, level, color, note }: { name: string; level: number; color: string; note?: string }) {
  const [hovered, setHovered] = useState(false);
  const [width, setWidth] = useState(0);

  useEffect(() => {
    // Allow the DOM to paint then trigger reflow
    const timer = setTimeout(() => setWidth(level), 300);
    return () => clearTimeout(timer);
  }, [level]);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{ marginBottom: "14px" }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginBottom: "6px",
          alignItems: "center",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <span
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "0.82rem",
              color: hovered ? color : "var(--text-primary)",
              transition: "color 0.2s",
              fontWeight: hovered ? 600 : 400,
            }}
          >
            {name}
          </span>
          {note && (
            <span
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.65rem",
                color: color,
                background: `${color}15`,
                padding: "1px 7px",
                borderRadius: "100px",
                marginLeft: "6px",
              }}
            >
              {note}
            </span>
          )}
        </div>
        <span
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "0.72rem",
            color: "var(--text-muted)",
          }}
        >
          {level}%
        </span>
      </div>
      <div
        style={{
          height: "4px",
          background: "rgba(255,255,255,0.06)",
          borderRadius: "2px",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            height: "100%",
            width: `${width}%`,
            background: `linear-gradient(90deg, ${color}, ${color}90)`,
            borderRadius: "2px",
            transition: "all 1s cubic-bezier(0.16, 1, 0.3, 1)",
            boxShadow: hovered ? `0 0 10px ${color}80` : "none",
          }}
        />
      </div>
    </div>
  );
}


const CERTS = [
  { title: "Data Analytics Using Tableau", issuer: "MetricMinds", date: "July 2024", icon: "📊" },
  { title: "Supervised Machine Learning", issuer: "DeepLearning.AI", date: "October 2025", icon: "🎓" },
];

export default function SkillsSection() {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <section
      id="skills"
      style={{
        padding: "120px clamp(24px, 8vw, 120px)",
        position: "relative",
      }}
    >
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        <Reveal>
          <span className="section-label">Expertise</span>
          <h2 className="section-title">
            Technical{" "}
            <span className="gradient-text">Arsenal</span>
          </h2>
          <div className="divider" />
        </Reveal>

        {/* Tab switcher */}
        <Reveal delay={100}>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "8px",
              marginBottom: "40px",
              padding: "6px",
              background: "rgba(255,255,255,0.03)",
              borderRadius: "14px",
              border: "1px solid rgba(255,255,255,0.06)",
              width: "fit-content",
            }}
          >
            {SKILL_CATEGORIES.map((cat, i) => (
              <button
                key={cat.label}
                onClick={() => setActiveTab(i)}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  padding: "8px 18px",
                  borderRadius: "10px",
                  border: "none",
                  background: activeTab === i ? "var(--bg-glass)" : "transparent",
                  color: activeTab === i ? cat.color : "var(--text-muted)",
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.8rem",
                  fontWeight: activeTab === i ? 600 : 400,
                  cursor: "none",
                  transition: "all 0.2s",
                  boxShadow: activeTab === i ? `0 0 20px ${cat.color}25` : "none",
                  borderColor: activeTab === i ? `${cat.color}30` : "transparent",
                  backdropFilter: activeTab === i ? "blur(8px)" : "none",
                }}
              >
                <span>{cat.icon}</span>
                {cat.label}
              </button>
            ))}
          </div>
        </Reveal>

        {/* Skill grid */}
        <Reveal delay={200}>
          <div className="glass-card" style={{ padding: "36px" }}>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
                gap: "0 48px",
              }}
            >
              {SKILL_CATEGORIES[activeTab].skills.map((skill) => (
                <SkillBar
                  key={skill.name}
                  name={skill.name}
                  level={skill.level}
                  color={SKILL_CATEGORIES[activeTab].color}
                  note={skill.note}
                />
              ))}
            </div>
          </div>
        </Reveal>

        {/* All tech tags */}
        <Reveal delay={300}>
          <div style={{ marginTop: "48px" }}>
            <p
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.72rem",
                color: "var(--text-muted)",
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                marginBottom: "16px",
              }}
            >
              Full Tech Stack
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
              {[
                "Java", "Python", "C++", "C", "JavaScript", "SQL",
                "TensorFlow", "PyTorch", "OpenCV", "MediaPipe", "HuggingFace", "NLP",
                "Spring Boot", "GCP", "Docker", "Kubernetes",
                "MySQL", "MongoDB", "Firebase", "PostgreSQL", "Graph DB",
                "NumPy", "Pandas", "Tableau", "OR-Tools", "LangGraph",
                "Git", "Jira", "BitBucket", "Slack", "Confluence",
                "AssemblyAI", "Orpheus TTS", "UMAP", "HDBSCAN", "XGBoost", "Autoencoder",
              ].map((tech, i) => {
                const colors = [
                  "var(--cyan)", "var(--purple)", "var(--pink)", "var(--green)", "var(--orange)"
                ];
                const c = colors[i % colors.length];
                return (
                  <span
                    key={tech}
                    style={{
                      padding: "5px 14px",
                      background: `${c}10`,
                      border: `1px solid ${c}30`,
                      borderRadius: "100px",
                      fontFamily: "var(--font-mono)",
                      fontSize: "0.72rem",
                      color: c,
                      transition: "all 0.2s",
                      cursor: "default",
                    }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLElement).style.background = `${c}20`;
                      (e.currentTarget as HTMLElement).style.transform = "scale(1.05)";
                      (e.currentTarget as HTMLElement).style.boxShadow = `0 4px 16px ${c}30`;
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLElement).style.background = `${c}10`;
                      (e.currentTarget as HTMLElement).style.transform = "scale(1)";
                      (e.currentTarget as HTMLElement).style.boxShadow = "none";
                    }}
                  >
                    {tech}
                  </span>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* Certifications */}
        <Reveal delay={400}>
          <div style={{ marginTop: "64px" }}>
            <p
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.72rem",
                color: "var(--text-muted)",
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                marginBottom: "20px",
              }}
            >
              Certifications
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "16px" }}>
              {CERTS.map((cert, i) => (
                <div
                  key={i}
                  className="glass-card"
                  style={{
                    padding: "20px 24px",
                    display: "flex",
                    gap: "16px",
                    alignItems: "center",
                    transition: "all 0.2s",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.borderColor = "rgba(0,245,255,0.5)";
                    (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.borderColor = "rgba(0,245,255,0.25)";
                    (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
                  }}
                >
                  <span style={{ fontSize: "1.5rem" }}>{cert.icon}</span>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: "0.9rem", color: "var(--text-primary)", marginBottom: "4px" }}>
                      {cert.title}
                    </div>
                    <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.72rem", color: "var(--cyan)" }}>
                      {cert.issuer}
                    </div>
                    <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.7rem", color: "var(--text-muted)", marginTop: "2px" }}>
                      {cert.date}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
