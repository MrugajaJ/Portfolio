"use client";
import React from "react";

export default function TechnicalIndexSection() {
  const experiences = [
    {
      role: "AI Infrastructure Intern",
      organization: "ATX Labs",
      period: "July 2026 to Present",
      location: "Pune, India",
      bullets: [
        "Architected multi-agent, low-latency multilingual speech-to-speech assistant handling natural pauses, barge-ins, and deterministic financial calculations grounded in a FalkorDB knowledge graph.",
        "Co-developed and optimized high-fidelity 3B-parameter Indic Text-to-Speech models (Vyom-TTS Hindi and Marathi 3B) released on Hugging Face for real-time conversational agents.",
        "Engineered automated AI evaluation and document ingestion pipelines for messy government records with nested tables, ink stamps, and embedded photos.",
        "Managed high-throughput vLLM inference pipelines and GPU compute allocation across deep learning workloads.",
      ],
    },
    {
      role: "Founding Software Engineering Intern",
      organization: "Terrasun Technologies",
      period: "February 2026 to June 2026",
      location: "Pune, India",
      bullets: [
        "Engineered automated data traceability pipeline using Java and PostgreSQL, accelerating semantic document querying by 42%.",
        "Integrated database-backed RAG architecture for multi-tenant enterprise applications, improving contextual document retrieval.",
      ],
    },
    {
      role: "Software Development Intern",
      organization: "PICT ECE",
      period: "March 2025 to May 2025",
      location: "Pune, India",
      bullets: [
        "Built a Google OR-Tools optimization engine in Python with 4,960+ variables, 800+ constraints, and graph-symmetry reduction, accelerating timetable generation to 0.8 seconds (12x speedup).",
      ],
    },
  ];

  const skillGroups = [
    {
      category: "Languages & Core",
      items: ["Java (600+ LeetCode problems)", "Python", "C++", "SQL", "Bash / Shell", "JavaScript / TypeScript"],
    },
    {
      category: "Deep Learning & Speech",
      items: [
        "PyTorch",
        "vLLM",
        "Hugging Face",
        "Speech-to-Speech",
        "RoBERTa & Transformers",
        "Document OCR & Vision",
        "UMAP & HDBSCAN",
        "SHAP Explainability",
      ],
    },
    {
      category: "Distributed Systems & Cloud",
      items: [
        "Spring Boot",
        "Kubernetes CRDs & Informers",
        "Docker",
        "gRPC Bidirectional Tunnels",
        "RabbitMQ & Celery",
        "FastAPI",
        "AWS (S3, Lambda)",
        "GCP",
      ],
    },
    {
      category: "Data & Graph Stores",
      items: [
        "PostgreSQL",
        "FalkorDB (Knowledge Graphs)",
        "Redis Pub/Sub",
        "Qdrant & FAISS (Vector DBs)",
        "Neo4j",
        "MongoDB",
      ],
    },
    {
      category: "Optimization & Mathematics",
      items: [
        "Google OR-Tools",
        "Constraint Programming",
        "Graph Symmetry Pruning",
        "Multimodal Distance Matrices",
        "Statistical Parity Auditing",
      ],
    },
  ];

  return (
    <section id="experience" style={{ margin: "56px 0" }}>
      <div className="paper-section-title">§ 1. Professional Appointments &amp; Technical Index</div>
      <h2 className="paper-section-heading">Industry Experience, Appointments &amp; Toolkit</h2>

      {/* Experience subsection */}
      <div style={{ marginBottom: "40px" }}>
        <h3
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "0.82rem",
            textTransform: "uppercase",
            letterSpacing: "0.08em",
            color: "var(--accent-orange)",
            marginBottom: "16px",
          }}
        >
          Professional Appointments
        </h3>

        <div style={{ display: "flex", flexDirection: "column", gap: "28px" }}>
          {experiences.map((exp, i) => (
            <div
              key={i}
              style={{
                borderLeft: "2px solid var(--border-rule-strong)",
                paddingLeft: "16px",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", marginBottom: "4px" }}>
                <span style={{ fontWeight: 600, color: "var(--text-ink)", fontSize: "1.05rem" }}>
                  {exp.role} <span style={{ color: "var(--text-muted)", fontWeight: 400 }}>at {exp.organization}</span>
                </span>
                <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.75rem", color: "var(--accent-orange)" }}>
                  {exp.period}
                </span>
              </div>
              <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "6px", marginTop: "8px" }}>
                {exp.bullets.map((b, idx) => (
                  <li key={idx} style={{ display: "flex", gap: "8px", fontSize: "0.92rem", color: "var(--text-muted)", lineHeight: 1.6 }}>
                    <span style={{ color: "var(--accent-orange)", flexShrink: 0 }}>•</span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Skills index table */}
      <div>
        <h3
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "0.82rem",
            textTransform: "uppercase",
            letterSpacing: "0.08em",
            color: "var(--accent-orange)",
            marginBottom: "16px",
          }}
        >
          Technical Competencies Index
        </h3>

        <div
          style={{
            border: "1px solid var(--border-rule)",
            background: "var(--bg-paper-wash)",
            padding: "20px 24px",
            fontFamily: "var(--font-mono)",
            fontSize: "0.78rem",
          }}
        >
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "20px" }}>
            {skillGroups.map((group, i) => (
              <div key={i}>
                <div style={{ fontWeight: 700, color: "var(--text-ink)", marginBottom: "8px", borderBottom: "1px solid var(--border-rule)", paddingBottom: "4px" }}>
                  {group.category}
                </div>
                <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "4px", color: "var(--text-muted)" }}>
                  {group.items.map((item, idx) => (
                    <li key={idx}>• {item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
