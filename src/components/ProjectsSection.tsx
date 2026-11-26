"use client";
import Reveal from "./Reveal";

const NetworkIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a3 3 0 0 0-3 3c0 .45.1.87.28 1.25L5.7 8.54A3 3 0 0 0 5 8a3 3 0 1 0 2.24 5l3.86 2.22A3.01 3.01 0 0 0 12 22a3 3 0 1 0 2.9-3.78l3.86-2.22A3 3 0 1 0 19 8a3 3 0 0 0-.7.08L14.72 6.25c.18-.38.28-.8.28-1.25a3 3 0 0 0-3-3z"/></svg>
);
const WaveformIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M12 3v18h2V3h-2zm-4 4v10h2V7H8zm8 0v10h2V7h-2zM4 10v4h2v-4H4zm16 0v4h2v-4h-2z"/></svg>
);
const BrainIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M13 3c-4.42 0-8 3.58-8 8 0 1.39.36 2.69.97 3.83L4 16.79V21h4.21l1.96-1.97C11.31 19.64 12.61 20 14 20c4.42 0 8-3.58 8-8v-1c0-4.42-3.58-8-9-8zm5 9c0 2.76-2.24 5-5 5-.64 0-1.26-.12-1.83-.33l-.75.76H9v-1.97l.79-.79C9.55 14.1 9.5 13.55 9.5 13c0-2.76 1.12-5 2.5-5 .87 0 1.5.67 1.5 1.5S13.37 11 12.5 11c-.28 0-.5.22-.5.5s.22.5.5.5c1.38 0 2.5-1.12 2.5-2.5 0-.46-.13-.9-.33-1.28C16.7 8.94 18 10.84 18 12z"/></svg>
);
const MapPinIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>
);
const ShieldCheckIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm-2 16l-4-4 1.41-1.41L10 14.17l6.59-6.59L18 9l-8 8z"/></svg>
);
const SearchDocIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z"/></svg>
);
const UsersIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z"/></svg>
);
const CareerIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M12 3L1 9l11 6 9-4.91V17h2V9L12 3zM5 13.18v4L12 21l7-3.82v-4L12 17l-7-3.82z"/></svg>
);

const PROJECT_ICONS: Record<string, React.ReactNode> = {
  network: <NetworkIcon />,
  waveform: <WaveformIcon />,
  brain: <BrainIcon />,
  map: <MapPinIcon />,
  shieldCheck: <ShieldCheckIcon />,
  searchDoc: <SearchDocIcon />,
  users: <UsersIcon />,
  career: <CareerIcon />,
};

const PROJECTS = [
  {
    title: "Vyom-TTS (Hindi & Marathi 3B)",
    subtitle: "3B-Parameter Open Indic Text-to-Speech Models",
    badge: "Hugging Face / Open Source",
    period: "2026",
    color: "var(--cyan)",
    accent: "rgba(0,245,255,0.12)",
    border: "rgba(0,245,255,0.4)",
    iconKey: "waveform",
    description:
      "Open-weights 3-billion-parameter neural speech-synthesis models engineered at ATX Labs for conversational, low-latency text-to-speech in Hindi and Marathi with natural acoustic fidelity and expressive prosody.",
    bullets: [
      "Trained and fine-tuned 3B-parameter neural TTS architectures optimized specifically for Indian language phonetics, contextual pronunciation, and conversational cadence.",
      "Engineered streaming inference pipelines delivering sub-second time-to-first-audio (TTFA), empowering low-latency conversational speech-to-speech AI assistants.",
      "Published open-source model weights on Hugging Face for the global AI research community.",
    ],
    tags: ["Hugging Face", "Text-to-Speech", "PyTorch", "vLLM", "Speech-to-Speech", "Indic NLP", "Hindi", "Marathi"],
    links: [
      { label: "HF: Hindi 3B", href: "https://huggingface.co/atx-labs/Vyom-TTS-Hindi-3B" },
      { label: "HF: Marathi 3B", href: "https://huggingface.co/atx-labs/Vyom-TTS-Marathi-3B" },
    ],
    featured: true,
  },
  {
    title: "LocalMesh",
    subtitle: "Cloud-to-Local Kubernetes Control Plane & Network Proxy",
    badge: "Cloud & Systems",
    period: "2026",
    color: "var(--cyan)",
    accent: "rgba(0,245,255,0.1)",
    border: "rgba(0,245,255,0.3)",
    iconKey: "network",
    description:
      "A developer tool that makes your local laptop behave as an in-cluster Kubernetes pod. Lets developers debug single microservices locally against real cluster traffic with zero mocking.",
    bullets: [
      "Engineered a custom Kubernetes control plane using Java and Spring Boot, implementing event-driven reconciliation through SharedInformers and Custom Resource Definitions (CRDs).",
      "Built a low-latency bidirectional gRPC pipeline to serialize and stream HTTP traffic from cloud infrastructure directly to local development environments.",
      "Developed a real-time observability dashboard using React, D3.js, Server-Sent Events and Redis Pub/Sub for live service topology and traffic monitoring.",
    ],
    tags: ["Kubernetes", "Java", "Spring Boot", "gRPC", "Redis", "React", "D3.js", "CRDs"],
    links: [{ label: "GitHub", href: "https://github.com/MrugajaJ/LocalMesh" }],
    featured: true,
  },
  {
    title: "MyMindSpace",
    subtitle: "Distributed Wellness & Conversational Voice Engine",
    badge: "Google GenAI Hackathon",
    period: "September 2025",
    color: "var(--purple)",
    accent: "rgba(180,77,255,0.1)",
    border: "rgba(180,77,255,0.3)",
    iconKey: "brain",
    description:
      "A distributed, event-driven mental wellness engine integrating speech-to-speech audio streams, fine-tuned transformer intent classification, and real-time structured script generation.",
    bullets: [
      "Built a distributed, event-driven processing architecture using Docker, FastAPI, and RabbitMQ to decouple background workers and process high-throughput conversational audio streams.",
      "Developed a low-latency processing engine integrating a fine-tuned RoBERTa transformer alongside LSTM sequence networks in PyTorch for multi-turn user-intent analysis.",
      "Implemented structured input validation using Pydantic, achieving sub-200ms API response times.",
    ],
    tags: ["FastAPI", "PyTorch", "RabbitMQ", "RoBERTa", "Docker", "Pydantic", "AssemblyAI", "Orpheus TTS"],
    links: [{ label: "Proof of Work", href: "#" }],
    featured: true,
  },
  {
    title: "Centroid",
    subtitle: "Fairness-Optimized Geographic Midpoint Engine",
    badge: "Geographic AI",
    period: "2026",
    color: "var(--orange)",
    accent: "rgba(255,107,43,0.1)",
    border: "rgba(255,107,43,0.3)",
    iconKey: "map",
    description:
      "An enterprise-grade geographic optimization engine that calculates the absolute fairest meeting hub for groups by minimizing transit time variance across driving, walking, and public transit.",
    bullets: [
      "Engineered an optimization engine in FastAPI and React that computes a fairness-weighted midpoint rather than naive geometric centroids, balancing multi-modal commute times.",
      "Integrated real-time distance matrices and venue ranking algorithms to evaluate cafes, restaurants, and coworking spaces with minimal standard deviation in travel duration.",
    ],
    tags: ["FastAPI", "React", "Python", "Geographic Optimization", "Distance Matrix", "Mapbox"],
    links: [{ label: "GitHub", href: "https://github.com/MrugajaJ/Centroid" }],
    featured: false,
  },
  {
    title: "FairScan (Verdana)",
    subtitle: "AI Fairness Auditing, Mitigation & Monitoring Toolkit",
    badge: "AI Safety & Ethics",
    period: "2026",
    color: "var(--pink)",
    accent: "rgba(255,45,120,0.1)",
    border: "rgba(255,45,120,0.3)",
    iconKey: "shieldCheck",
    description:
      "A unified Python toolkit providing an end-to-end pipeline for detecting, mitigating, and continuously monitoring demographic and statistical bias in production ML models.",
    bullets: [
      "Engineered metric auditing evaluating demographic parity, equalized odds, and disparate impact across tabular and neural classification models.",
      "Implemented pre-processing reweighing and post-processing threshold optimization, paired with asynchronous continuous fairness monitoring via Celery and Redis.",
      "Generated automated executive and compliance reports using Jinja2, WeasyPrint, and LLM-powered audit explanations.",
    ],
    tags: ["Python", "AI Ethics", "Celery", "Redis", "WeasyPrint", "Scikit-Learn", "Claude API"],
    links: [{ label: "GitHub", href: "https://github.com/MrugajaJ/Verdana" }],
    featured: false,
  },
  {
    title: "Explainable RAG (CORAG)",
    subtitle: "Non-LLM Cross-Encoder Reranking & SHAP Attribution",
    badge: "Advanced RAG",
    period: "2026",
    color: "var(--cyan)",
    accent: "rgba(0,245,255,0.1)",
    border: "rgba(0,245,255,0.3)",
    iconKey: "searchDoc",
    description:
      "A completely open-source RAG architecture integrating hosted Gemma 4 query refinement, Qdrant vector retrieval, and non-LLM cross-encoder reranking paired with SHAP feature attribution.",
    bullets: [
      "Architected query refinement pipeline with hosted Gemma 4 for legal disambiguation, synonym expansion, and multi-query dense vector retrieval on Qdrant.",
      "Built a non-LLM cross-encoder reranking pipeline paired with a SHAP attribution layer, producing transparent interpretability explanations without LLM generation cost or hallucinations.",
    ],
    tags: ["Qdrant", "RAG", "SHAP", "Cross-Encoders", "Gemma 4", "Vector Search", "Transformers"],
    links: [],
    featured: false,
  },
  {
    title: "Vettly",
    subtitle: "Vector-Powered Candidate Matching Engine",
    badge: "AI Search & Ranking",
    period: "2026",
    color: "var(--green)",
    accent: "rgba(57,255,20,0.08)",
    border: "rgba(57,255,20,0.3)",
    iconKey: "users",
    description:
      "High-throughput candidate search and vetting pipeline capable of indexing and ranking 100,000 candidate profiles into behaviorally validated shortlists in under 65 seconds.",
    bullets: [
      "Engineered dense semantic vector indexing using FAISS and SentenceTransformers (MiniLM) combined with TF-IDF and RapidFuzz fuzzy skill matching.",
      "Designed composite ranking algorithms that evaluate domain expertise, role duration, and behavioral indicators with sub-second per-query retrieval.",
    ],
    tags: ["FAISS", "SentenceTransformers", "TF-IDF", "RapidFuzz", "Python", "Vector Search"],
    links: [{ label: "GitHub", href: "https://github.com/MrugajaJ/Vettly" }],
    featured: false,
  },
  {
    title: "Aspira",
    subtitle: "AI Chatbot for Intelligent Career Counseling",
    badge: "Govt Copyrighted",
    period: "2025 – 2026",
    color: "var(--purple)",
    accent: "rgba(180,77,255,0.1)",
    border: "rgba(180,77,255,0.3)",
    iconKey: "career",
    description:
      "Intelligent career exploration platform with conversation memory, multi-turn state persistence, and personalized career path synthesis.",
    bullets: [
      "Architected conversation-memory backend in FastAPI with MongoDB persistence for contextualized user guidance across multi-turn sessions.",
      "Granted official Software Copyright by the Government of India and co-authored technical paper published in collaboration with PICT faculty.",
    ],
    tags: ["FastAPI", "MongoDB", "Conversation Memory", "Copyrighted", "Python", "React"],
    links: [{ label: "GitHub", href: "https://github.com/MrugajaJ/Aspira" }],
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
