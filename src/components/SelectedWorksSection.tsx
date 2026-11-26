"use client";
import React from "react";

interface CaseStudy {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  affiliation: string;
  period: string;
  marginNote: {
    label: string;
    metrics: string[];
    links: { text: string; url: string }[];
  };
  abstract: string;
  architectureDetails: string[];
  stack: string[];
}

const CASE_STUDIES: CaseStudy[] = [
  {
    id: "vyom-tts",
    number: "2.1",
    title: "Vyom-TTS (Hindi & Marathi 3B)",
    subtitle: "3B-Parameter Open Neural Text-to-Speech Models",
    affiliation: "ATX Labs (Speech & Infrastructure)",
    period: "2026",
    marginNote: {
      label: "Model Artifacts & Specs",
      metrics: [
        "Parameters: 3.12B weights",
        "Target: Conversational Indic audio",
        "Latency: Sub-second TTFA",
        "Framework: PyTorch & vLLM",
      ],
      links: [
        { text: "Hugging Face (Hindi 3B)", url: "https://huggingface.co/atx-labs/Vyom-TTS-Hindi-3B" },
        { text: "Hugging Face (Marathi 3B)", url: "https://huggingface.co/atx-labs/Vyom-TTS-Marathi-3B" },
      ],
    },
    abstract:
      "Conversational speech assistants in Indian languages often suffer from robotic prosody and high synthesis latency. Vyom-TTS investigates whether a 3B transformer acoustic model can maintain regional phonetic nuances while streaming audio chunks under strict latency budgets.",
    architectureDetails: [
      "Fine-tuned transformer acoustic models trained on verified multilingual Indic speech corpora to capture dialectal cadence and conjunct consonants.",
      "Engineered streaming inference pipelines compatible with vLLM and GPU allocation schedulers, enabling sub-second time-to-first-audio for live telephone dialogues.",
      "Published open-source model weights on Hugging Face to provide public research baselines for Indic voice technology.",
    ],
    stack: ["PyTorch", "vLLM", "Hugging Face", "Text-to-Speech", "Indic NLP", "Hindi", "Marathi"],
  },
  {
    id: "localmesh",
    number: "2.2",
    title: "LocalMesh",
    subtitle: "Cloud-to-Local Kubernetes Control Plane & Network Proxy",
    affiliation: "Independent Systems Architecture",
    period: "2026",
    marginNote: {
      label: "Systems Topology",
      metrics: [
        "Controller: Java & Spring Boot",
        "Transport: Bidirectional gRPC",
        "Reconciliation: SharedInformers",
        "Loop time: Under 2 seconds",
      ],
      links: [
        { text: "Source (GitHub)", url: "https://github.com/MrugajaJ/LocalMesh" },
      ],
    },
    abstract:
      "Developing microservices inside a complex cloud cluster presents a difficult dilemma: running fifteen dependent services locally exhausts memory, while remote test deployments slow feedback loops to minutes. LocalMesh treats the developer laptop as an active cluster pod.",
    architectureDetails: [
      "Engineered a custom Kubernetes control plane using Java and Spring Boot that synchronizes with cluster state via Custom Resource Definitions (CRDs) and SharedInformers.",
      "Built an encrypted bidirectional gRPC tunnel that transparently intercepts selected cluster traffic and proxies it directly to local host ports.",
      "Built a live observability interface in React and D3.js powered by Redis Pub/Sub and Server-Sent Events to track routing topology in real time.",
    ],
    stack: ["Java", "Kubernetes", "Spring Boot", "gRPC", "Redis", "D3.js", "CRDs"],
  },
  {
    id: "fairscan",
    number: "2.3",
    title: "FairScan (Verdana)",
    subtitle: "AI Fairness Auditing, Mitigation & Continuous Monitoring",
    affiliation: "AI Ethics & Safety Research",
    period: "2026",
    marginNote: {
      label: "Auditing Metrics",
      metrics: [
        "Metrics: Demographic parity & equalized odds",
        "Mitigation: Pre-reweighing & thresholding",
        "Engine: Celery worker & Redis broker",
        "Reporting: Automated WeasyPrint PDF",
      ],
      links: [
        { text: "Source (GitHub)", url: "https://github.com/MrugajaJ/Verdana" },
      ],
    },
    abstract:
      "Machine learning models deployed in production frequently drift or perpetuate historical disparities against protected groups. FairScan provides an automated, reproducible pipeline to audit datasets, evaluate statistical parity, apply mitigation algorithms, and generate audit reports.",
    architectureDetails: [
      "Implemented disparate impact and demographic parity evaluators for multi-class and binary tabular predictions.",
      "Engineered pre-processing data reweighing and post-processing decision threshold optimization to bring disparate impact ratios within regulatory thresholds.",
      "Assembled automated report synthesis with Jinja2 and WeasyPrint, integrating continuous monitoring workers managed through Celery and Redis.",
    ],
    stack: ["Python", "Celery", "Redis", "Scikit-Learn", "WeasyPrint", "AI Ethics"],
  },
  {
    id: "centroid",
    number: "2.4",
    title: "Centroid",
    subtitle: "Fairness-Optimized Geographic Midpoint Engine",
    affiliation: "Algorithmic Geographic Optimization",
    period: "2026",
    marginNote: {
      label: "Optimization Objective",
      metrics: [
        "Goal: Minimize travel time variance",
        "Transit modes: Driving, transit, walking",
        "Backend: FastAPI & Distance Matrices",
        "Frontend: React & Mapbox GL",
      ],
      links: [
        { text: "Source (GitHub)", url: "https://github.com/MrugajaJ/Centroid" },
      ],
    },
    abstract:
      "Geometric centerpoints rarely represent fair meeting places for groups because commute speeds vary dramatically by transportation mode. Centroid formulates meeting place selection as an optimization problem minimizing variance in travel times.",
    architectureDetails: [
      "Constructed a multi-modal transit matrix solver in FastAPI evaluating pairwise travel durations across driving, walking, and public transit.",
      "Designed a composite ranking algorithm that weights commute fairness alongside venue ratings to propose meeting hubs where no single participant bears an outsized commute.",
      "Connected real-time map projections with interactive participant weighting for dynamic group coordination.",
    ],
    stack: ["FastAPI", "React", "Python", "Geographic Optimization", "Mapbox", "Transit API"],
  },
  {
    id: "explainable-rag",
    number: "2.5",
    title: "Explainable RAG (CORAG)",
    subtitle: "Non-LLM Cross-Encoder Reranking & SHAP Attribution",
    affiliation: "Legal Document Retrieval Research",
    period: "2026",
    marginNote: {
      label: "Retrieval Architecture",
      metrics: [
        "Corpus: Maharashtra Acts & statutes",
        "Reranker: Non-LLM Cross-Encoder",
        "Attribution: SHAP token importance",
        "Vector Index: Qdrant HNSW",
      ],
      links: [],
    },
    abstract:
      "Retrieval-Augmented Generation models in legal and compliance domains often obscure why specific chunks were selected over others. This project replaces generative rerankers with an explainable cross-encoder paired with a SHAP attribution layer.",
    architectureDetails: [
      "Structured query refinement with hosted Gemma 4 for legal synonym expansion and multi-angle query generation.",
      "Indexed dense document embeddings in Qdrant with HNSW similarity search on Maharashtra state statutory collections.",
      "Interpreted cross-encoder scoring decisions through SHAP feature attribution to highlight which exact clauses drove passage ranking.",
    ],
    stack: ["Qdrant", "SHAP", "Cross-Encoders", "Gemma 4", "RAG", "Transformers"],
  },
  {
    id: "aspira",
    number: "2.6",
    title: "Aspira",
    subtitle: "Conversational Career Guidance System",
    affiliation: "Government Copyright & PICT Research",
    period: "2025 to 2026",
    marginNote: {
      label: "Copyright & Publication",
      metrics: [
        "Status: Govt of India Copyright granted",
        "Research: Co-authored PICT paper",
        "State store: MongoDB session graph",
        "Backend: FastAPI conversational core",
      ],
      links: [
        { text: "Source (GitHub)", url: "https://github.com/MrugajaJ/Aspira" },
      ],
    },
    abstract:
      "Traditional career guidance tools present static branching surveys with zero memory of student preferences across sessions. Aspira implements an intelligent conversational agent with stateful user memory, officially recognized through a software copyright granted by the Government of India.",
    architectureDetails: [
      "Engineered multi-turn dialogue management with persistent conversational memory stored in MongoDB.",
      "Synthesized personalized academic recommendations tailored to student coursework, skill levels, and aspirations.",
      "Co-authored technical research paper alongside PICT department faculty detailing the conversational guidance architecture.",
    ],
    stack: ["FastAPI", "MongoDB", "Conversation Memory", "Python", "React", "Copyrighted"],
  },
];

export default function SelectedWorksSection() {
  return (
    <section id="selected-works" style={{ margin: "56px 0" }}>
      <div className="paper-section-title">§ 2. Selected Works</div>
      <h2 className="paper-section-heading">Systems Architecture &amp; Case Studies</h2>

      <p style={{ color: "var(--text-muted)", fontSize: "1.02rem", marginBottom: "36px" }}>
        Selected software artifacts and machine learning implementations formatted as cited case
        studies. Each entry summarizes the underlying problem, architectural choices, and verification
        metrics, with technical parameters detailed in the margin.
      </p>

      <div style={{ display: "flex", flexDirection: "column", gap: "48px" }}>
        {CASE_STUDIES.map((study) => (
          <article
            key={study.id}
            id={study.id}
            style={{
              borderTop: "1px solid var(--border-rule)",
              paddingTop: "28px",
            }}
          >
            {/* Header info */}
            <div style={{ marginBottom: "16px" }}>
              <div
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.75rem",
                  color: "var(--accent-orange)",
                  fontWeight: 600,
                  marginBottom: "4px",
                }}
              >
                Case Study {study.number} | {study.affiliation} ({study.period})
              </div>
              <h3
                style={{
                  fontSize: "1.45rem",
                  fontWeight: 600,
                  color: "var(--text-ink)",
                  marginBottom: "4px",
                }}
              >
                {study.title}
              </h3>
              <div
                style={{
                  fontFamily: "var(--font-serif)",
                  fontStyle: "italic",
                  color: "var(--text-muted)",
                  fontSize: "1rem",
                }}
              >
                {study.subtitle}
              </div>
            </div>

            {/* Grid with main prose and margin note */}
            <div className="distill-grid">
              {/* Main text column */}
              <div className="distill-main">
                {/* Abstract quote box */}
                <div
                  style={{
                    background: "var(--bg-paper-wash)",
                    borderLeft: "2px solid var(--border-rule-strong)",
                    padding: "14px 18px",
                    fontFamily: "var(--font-serif)",
                    fontSize: "0.95rem",
                    color: "var(--text-ink)",
                    lineHeight: 1.6,
                    marginBottom: "20px",
                  }}
                >
                  <strong style={{ fontFamily: "var(--font-mono)", fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.08em", display: "block", marginBottom: "4px", color: "var(--text-muted)" }}>
                    Abstract &amp; Problem Statement
                  </strong>
                  {study.abstract}
                </div>

                {/* Architectural highlights */}
                <div style={{ marginBottom: "20px" }}>
                  <div
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: "0.75rem",
                      fontWeight: 600,
                      textTransform: "uppercase",
                      letterSpacing: "0.08em",
                      color: "var(--text-muted)",
                      marginBottom: "10px",
                    }}
                  >
                    Implementation Highlights
                  </div>
                  <ul
                    style={{
                      listStyle: "none",
                      display: "flex",
                      flexDirection: "column",
                      gap: "10px",
                      fontSize: "0.95rem",
                      color: "var(--text-ink)",
                    }}
                  >
                    {study.architectureDetails.map((detail, idx) => (
                      <li key={idx} style={{ display: "flex", gap: "10px", alignItems: "baseline" }}>
                        <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.72rem", color: "var(--accent-orange)", flexShrink: 0 }}>
                          [{idx + 1}]
                        </span>
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tech tag list */}
                <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                  {study.stack.map((t) => (
                    <span
                      key={t}
                      style={{
                        fontFamily: "var(--font-mono)",
                        fontSize: "0.68rem",
                        background: "#FFFFFF",
                        border: "1px solid var(--border-rule)",
                        padding: "2px 8px",
                        color: "var(--text-muted)",
                      }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Tufte Margin column */}
              <aside className="distill-margin">
                <div className="sidenote">
                  <div style={{ fontWeight: 600, color: "var(--text-ink)", marginBottom: "6px", textTransform: "uppercase", fontSize: "0.7rem", letterSpacing: "0.08em" }}>
                    {study.marginNote.label}
                  </div>
                  <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "4px", marginBottom: "12px" }}>
                    {study.marginNote.metrics.map((m, idx) => (
                      <li key={idx}>• {m}</li>
                    ))}
                  </ul>

                  {study.marginNote.links.length > 0 && (
                    <div style={{ borderTop: "1px dashed var(--border-rule)", paddingTop: "8px" }}>
                      <div style={{ fontSize: "0.68rem", color: "var(--text-faint)", marginBottom: "4px" }}>
                        Artifact Links:
                      </div>
                      {study.marginNote.links.map((link) => (
                        <div key={link.text} style={{ marginBottom: "3px" }}>
                          <a href={link.url} target="_blank" rel="noreferrer" style={{ fontSize: "0.74rem" }}>
                            {link.text} ↗
                          </a>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </aside>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
