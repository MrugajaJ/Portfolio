"use client";
import { useState, useEffect, useRef } from "react";
import Reveal from "./Reveal";

type Skill = { name: string; level: number; note?: string };

const SKILL_CATEGORIES = [
  {
    label: "Languages",
    icon: "{ }",
    color: "var(--cyan)",
    accent: "rgba(0,245,255,0.1)",
    skills: [
      { name: "Java", level: 95, note: "600+ LeetCode / Systems" },
      { name: "Python", level: 94, note: "AI & Distributed Services" },
      { name: "C++", level: 85 },
      { name: "SQL", level: 88, note: "PostgreSQL & Complex Queries" },
      { name: "Bash / Shell", level: 82 },
      { name: "JavaScript / TypeScript", level: 82 },
    ] as Skill[],
  },
  {
    label: "AI & Deep Learning",
    icon: <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a4 4 0 0 1 4 4c0 .75-.21 1.45-.58 2.04L17 9.5l2.5-1 1 2.5-2.5 1v1l2.5 1-1 2.5L17 14.5l-1.58 1.46c.37.59.58 1.29.58 2.04a4 4 0 0 1-8 0c0-.75.21-1.45.58-2.04L7 14.5l-2.5 1-1-2.5 2.5-1v-1l-2.5-1 1-2.5L7 9.5l1.58-1.46A4 4 0 0 1 8 6a4 4 0 0 1 4-4zm0 2a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm0 12a2 2 0 1 0 0 4 2 2 0 0 0 0-4z"/></svg>,
    color: "var(--purple)",
    accent: "rgba(180,77,255,0.1)",
    skills: [
      { name: "PyTorch & Transformers", level: 92, note: "RoBERTa / LSTM / NIDS" },
      { name: "vLLM & LLM Serving", level: 90, note: "High-Throughput Inference" },
      { name: "Multi-Agent Systems", level: 90, note: "LangGraph / CrewAI" },
      { name: "GraphRAG & Advanced RAG", level: 92, note: "FalkorDB / Qdrant / SHAP" },
      { name: "Speech-to-Speech & Audio", level: 86, note: "Low-Latency Barge-In" },
      { name: "Document OCR & AI Eval", level: 88, note: "Nested Tables / Vision" },
    ] as Skill[],
  },
  {
    label: "Cloud & Backend",
    icon: <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M6.5 20Q4.22 20 2.61 18.43 1 16.85 1 14.58q0-1.95 1.17-3.48 1.17-1.53 3.08-1.95.51-2.29 2.31-3.72Q9.36 4 11.5 4q2.53 0 4.26 1.74Q17.5 7.47 17.5 10q1.91.22 3.2 1.58Q22 12.96 22 14.9q0 2.04-1.43 3.57Q19.14 20 17.1 20z"/></svg>,
    color: "var(--pink)",
    accent: "rgba(255,45,120,0.1)",
    skills: [
      { name: "Spring Boot (Java)", level: 92, note: "Control Planes / Microservices" },
      { name: "Kubernetes & Docker", level: 88, note: "CRDs / Informers / Pods" },
      { name: "FastAPI & Python", level: 92, note: "Event-driven / Async" },
      { name: "gRPC & Network Tunnels", level: 85, note: "Bidirectional Streaming" },
      { name: "RabbitMQ & Celery", level: 86, note: "Distributed Message Queues" },
      { name: "AWS & GCP", level: 82, note: "S3 / Lambda / Compute" },
    ] as Skill[],
  },
  {
    label: "Data & Databases",
    icon: <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M12 3C7.58 3 4 4.79 4 7v10c0 2.21 3.58 4 8 4s8-1.79 8-4V7c0-2.21-3.58-4-8-4zm0 2c3.87 0 6 1.5 6 2s-2.13 2-6 2-6-1.5-6-2 2.13-2 6-2zm6 12c0 .5-2.13 2-6 2s-6-1.5-6-2v-2.23C7.61 15.57 9.72 16 12 16s4.39-.43 6-1.23V17zm0-4c0 .5-2.13 2-6 2s-6-1.5-6-2v-2.23C7.61 11.57 9.72 12 12 12s4.39-.43 6-1.23V13z"/></svg>,
    color: "var(--green)",
    accent: "rgba(57,255,20,0.08)",
    skills: [
      { name: "PostgreSQL", level: 90, note: "Traceability / Multi-tenant" },
      { name: "FalkorDB & Neo4j", level: 88, note: "Knowledge Graphs / Cypher" },
      { name: "Redis & Pub/Sub", level: 88, note: "Caching / Streaming / SSE" },
      { name: "Qdrant & FAISS", level: 88, note: "Vector Similarity Search" },
      { name: "MongoDB", level: 84 },
      { name: "SQLAlchemy & Pandas", level: 90 },
    ] as Skill[],
  },
  {
    label: "Systems & Tools",
    icon: <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M22.7 19l-9.1-9.1c.9-2.3.4-5-1.5-6.9-2-2-5-2.4-7.4-1.3L9 6 6 9 1.6 4.7C.4 7.1.9 10.1 2.9 12.1c1.9 1.9 4.6 2.4 6.9 1.5l9.1 9.1c.4.4 1 .4 1.4 0l2.3-2.3c.5-.4.5-1.1.1-1.4z"/></svg>,
    color: "var(--orange)",
    accent: "rgba(255,107,43,0.1)",
    skills: [
      { name: "Distributed Systems & Sync", level: 88, note: "Multi-threading & Queues" },
      { name: "GPU Allocation & Pipelines", level: 88, note: "Modal / vLLM / CUDA" },
      { name: "Google OR-Tools", level: 85, note: "Constraint Optimization" },
      { name: "Git & GitHub", level: 94 },
      { name: "UMAP & HDBSCAN", level: 88, note: "Clustering & Anomaly Detection" },
      { name: "Linux, Nginx & Helm", level: 84 },
    ] as Skill[],
  },
];



function SkillBar({ name, level, color, note }: { name: string; level: number; color: string; note?: string }) {
  const [hovered, setHovered] = useState(false);
  const [width, setWidth] = useState(0);
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = barRef.current;
    if (!el) return;
    // Animate only once the bar track is visible in the viewport
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          // Small rAF delay so the browser has painted the 0-width state first
          requestAnimationFrame(() => {
            requestAnimationFrame(() => setWidth(level));
          });
          observer.unobserve(el);
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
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
                background: `${color}22`,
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
      {/* Bar track */}
      <div
        ref={barRef}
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
            background: color,
            opacity: 0.85,
            borderRadius: "2px",
            transition: "width 1s cubic-bezier(0.16, 1, 0.3, 1)",
            boxShadow: hovered ? `0 0 10px ${color}` : "none",
          }}
        />
      </div>
    </div>
  );
}


const CERT_ICONS = {
  chart: <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M3 3v18h18v-2H5V3H3zm4 14l4-4.5 4 4.5 4.5-6-1.5-1.5L15 14l-4-4.5L7 14l-3-3.5-1.5 1.5L7 17z"/></svg>,
  grad: <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 3L1 9l11 6 9-4.91V17h2V9L12 3zM5 13.18v4L12 21l7-3.82v-4L12 17l-7-3.82z"/></svg>,
};
const CERTS = [
  { title: "Data Analytics Using Tableau", issuer: "MetricMinds", date: "July 2024", icon: CERT_ICONS.chart },
  { title: "Supervised Machine Learning", issuer: "DeepLearning.AI", date: "October 2025", icon: CERT_ICONS.grad },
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
                "Java", "Python", "C++", "SQL", "Bash", "JavaScript", "TypeScript",
                "PyTorch", "vLLM", "Modal", "LangGraph", "CrewAI", "Multi-Agent Systems",
                "FalkorDB", "Neo4j", "GraphRAG", "Qdrant", "FAISS", "SentenceTransformers",
                "Spring Boot", "FastAPI", "Docker", "Kubernetes", "gRPC", "RabbitMQ", "Celery",
                "PostgreSQL", "Redis Pub/Sub", "MongoDB", "AWS S3/Lambda", "GCP",
                "Google OR-Tools", "HDBSCAN", "UMAP", "SHAP", "RoBERTa", "Document OCR",
                "Speech-to-Speech", "OpenCV", "MediaPipe", "WeasyPrint", "Tableau", "Git",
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
                  <span style={{ color: "var(--cyan)", display: "flex", alignItems: "center" }}>{cert.icon}</span>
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
