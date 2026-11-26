"use client";
import React, { useState } from "react";

export default function LabNotesSection() {
  const [activeTab, setActiveTab] = useState<"loss" | "logs">("loss");

  return (
    <section id="lab-notes" style={{ margin: "56px 0" }}>
      <div className="paper-section-title">§ 3. Research Log</div>
      <h2 className="paper-section-heading">Lab Notes &amp; Failed Experiments</h2>

      <p style={{ color: "var(--text-muted)", fontSize: "1.02rem", marginBottom: "24px" }}>
        Production systems and working models are the end result of many discarded hypotheses,
        numerical instabilities, and debugging sessions. These unvarnished engineering notes record
        failures, loss curves, and non-obvious fixes encountered while building.
      </p>

      {/* Tab toggle */}
      <div
        style={{
          display: "flex",
          gap: "8px",
          borderBottom: "1px solid var(--border-rule)",
          marginBottom: "24px",
        }}
      >
        <button
          onClick={() => setActiveTab("loss")}
          style={{
            padding: "8px 16px",
            background: "none",
            border: "none",
            borderBottom: activeTab === "loss" ? "2px solid var(--accent-orange)" : "2px solid transparent",
            fontFamily: "var(--font-mono)",
            fontSize: "0.8rem",
            color: activeTab === "loss" ? "var(--text-ink)" : "var(--text-muted)",
            fontWeight: activeTab === "loss" ? 600 : 400,
            cursor: "pointer",
          }}
        >
          Figure 2: Training Loss Anomaly &amp; Divergence
        </button>
        <button
          onClick={() => setActiveTab("logs")}
          style={{
            padding: "8px 16px",
            background: "none",
            border: "none",
            borderBottom: activeTab === "logs" ? "2px solid var(--accent-orange)" : "2px solid transparent",
            fontFamily: "var(--font-mono)",
            fontSize: "0.8rem",
            color: activeTab === "logs" ? "var(--text-ink)" : "var(--text-muted)",
            fontWeight: activeTab === "logs" ? 600 : 400,
            cursor: "pointer",
          }}
        >
          Engineering Post-Mortems &amp; Logs
        </button>
      </div>

      {activeTab === "loss" ? (
        /* Loss curve visualization */
        <div
          style={{
            border: "1px solid var(--border-rule)",
            background: "var(--bg-paper-wash)",
            padding: "24px",
            marginBottom: "32px",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "baseline",
              marginBottom: "16px",
              fontFamily: "var(--font-mono)",
              fontSize: "0.75rem",
              color: "var(--text-muted)",
            }}
          >
            <span>Metric: Cross-Entropy Reconstruction Loss</span>
            <span>Dataset: 140,000 Network Flow Profiles</span>
          </div>

          {/* SVG Loss Curve */}
          <div style={{ width: "100%", overflowX: "auto" }}>
            <svg
              viewBox="0 0 680 260"
              style={{
                width: "100%",
                height: "auto",
                background: "#FFFFFF",
                border: "1px solid var(--border-rule)",
                display: "block",
              }}
            >
              {/* Grid Lines */}
              <line x1="60" y1="30" x2="650" y2="30" stroke="#EBE6DC" strokeWidth="1" strokeDasharray="3 3" />
              <line x1="60" y1="80" x2="650" y2="80" stroke="#EBE6DC" strokeWidth="1" strokeDasharray="3 3" />
              <line x1="60" y1="130" x2="650" y2="130" stroke="#EBE6DC" strokeWidth="1" strokeDasharray="3 3" />
              <line x1="60" y1="180" x2="650" y2="180" stroke="#EBE6DC" strokeWidth="1" strokeDasharray="3 3" />
              <line x1="60" y1="220" x2="650" y2="220" stroke="#1A1918" strokeWidth="1" />
              <line x1="60" y1="20" x2="60" y2="220" stroke="#1A1918" strokeWidth="1" />

              {/* Y Axis Labels */}
              <text x="25" y="34" fill="#5C5852" fontSize="10" fontFamily="JetBrains Mono, monospace">2.50</text>
              <text x="25" y="84" fill="#5C5852" fontSize="10" fontFamily="JetBrains Mono, monospace">1.80</text>
              <text x="25" y="134" fill="#5C5852" fontSize="10" fontFamily="JetBrains Mono, monospace">1.00</text>
              <text x="25" y="184" fill="#5C5852" fontSize="10" fontFamily="JetBrains Mono, monospace">0.30</text>
              <text x="25" y="224" fill="#5C5852" fontSize="10" fontFamily="JetBrains Mono, monospace">0.00</text>

              {/* X Axis Labels */}
              <text x="60" y="240" fill="#5C5852" fontSize="10" fontFamily="JetBrains Mono, monospace">Ep 0</text>
              <text x="180" y="240" fill="#5C5852" fontSize="10" fontFamily="JetBrains Mono, monospace">Ep 10</text>
              <text x="320" y="240" fill="#5C5852" fontSize="10" fontFamily="JetBrains Mono, monospace">Ep 20</text>
              <text x="460" y="240" fill="#5C5852" fontSize="10" fontFamily="JetBrains Mono, monospace">Ep 30</text>
              <text x="600" y="240" fill="#5C5852" fontSize="10" fontFamily="JetBrains Mono, monospace">Ep 40</text>

              {/* Failed Run (Red/Orange dashed line showing sudden gradient explosion) */}
              <path
                d="M 60 40 Q 100 65 140 100 T 200 135 L 220 148 L 235 90 L 245 35 L 250 15"
                fill="none"
                stroke="#C73E00"
                strokeWidth="1.8"
                strokeDasharray="4 4"
              />

              {/* Callout box for divergence */}
              <circle cx="245" cy="35" r="4" fill="#C73E00" />
              <line x1="245" y1="35" x2="285" y2="45" stroke="#C73E00" strokeWidth="1" />
              <rect x="290" y="32" width="180" height="34" fill="#F4F1EA" stroke="#D6D1C4" strokeWidth="1" />
              <text x="298" y="46" fill="#C73E00" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="600">
                Run A: Gradient Explosion
              </text>
              <text x="298" y="58" fill="#5C5852" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
                lr=1e-3, warmup=0 (NaN at Ep 14)
              </text>

              {/* Converged Training Run (Solid dark line) */}
              <path
                d="M 60 42 C 100 70 140 120 200 155 C 280 185 360 196 460 202 C 540 206 590 208 640 210"
                fill="none"
                stroke="#1A1918"
                strokeWidth="2"
              />

              {/* Validation Loss Run (Orange line) */}
              <path
                d="M 60 48 C 100 78 140 128 200 162 C 280 190 360 200 460 205 C 540 209 590 211 640 212"
                fill="none"
                stroke="#FF4F00"
                strokeWidth="1.5"
              />

              {/* Converged Checkpoint Marker */}
              <circle cx="620" cy="210" r="3.5" fill="#1A1918" />
              <line x1="620" y1="210" x2="620" y2="175" stroke="#1A1918" strokeWidth="1" strokeDasharray="2 2" />
              <rect x="520" y="148" width="125" height="24" fill="#F4F1EA" stroke="#D6D1C4" strokeWidth="1" />
              <text x="528" y="164" fill="#1A1918" fontSize="9" fontFamily="JetBrains Mono, monospace">
                Optimal Loss: 0.142
              </text>
            </svg>
          </div>

          {/* Legend & Note */}
          <div
            style={{
              marginTop: "16px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: "12px",
              fontFamily: "var(--font-mono)",
              fontSize: "0.74rem",
            }}
          >
            <div style={{ display: "flex", gap: "16px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                <span style={{ width: "16px", height: "2px", background: "#1A1918", display: "inline-block" }} />
                <span>Run B: Train (Cosine Warmup)</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                <span style={{ width: "16px", height: "2px", background: "#FF4F00", display: "inline-block" }} />
                <span>Run B: Validation</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                <span style={{ width: "16px", height: "2px", background: "#C73E00", borderBottom: "1px dashed #C73E00", display: "inline-block" }} />
                <span>Run A: Failed Run (No Warmup)</span>
              </div>
            </div>
            <div style={{ color: "var(--text-muted)" }}>
              Takeaway: PyTorch autoencoder reconstruction requires 800-step linear warmup to avoid latent collapse.
            </div>
          </div>
        </div>
      ) : (
        /* Detailed Log Entries */
        <div style={{ display: "flex", flexDirection: "column", gap: "16px", marginBottom: "32px" }}>
          {[
            {
              id: "LOG-2026.10.18",
              module: "vLLM & Speech Inference",
              problem: "KV-cache allocation fragmentation under multi-speaker concurrency",
              detail:
                "PagedAttention block size was initially configured at 16 tokens. When serving conversational Hindi audio requests with variable sequence lengths, memory fragmentation caused CUDA allocation thrashing. Increasing block size to 32 and reserving 12% GPU memory margin stabilized sub-second time-to-first-audio.",
              status: "Resolved in branch prod-vllm-tune",
            },
            {
              id: "LOG-2026.08.04",
              module: "LocalMesh K8s Control Plane",
              problem: "SharedInformer reconciliation storm during cluster churn",
              detail:
                "When pods were rapidly terminated or scaled in the Kubernetes cluster, the custom CRD informers triggered concurrent update loops that saturated the developer gRPC tunnel. Added an exponential backoff workqueue with key deduplication to batch updates within a 50ms window.",
              status: "Merged into LocalMesh core",
            },
            {
              id: "LOG-2026.05.12",
              module: "FalkorDB / Knowledge Graph RAG",
              problem: "Recursive multi-hop Cypher queries exceeding 400ms SLA",
              detail:
                "Deep 5-hop parent-child entity traversal caused unindexed breadth searches on document relations. Replaced arbitrary variable-length path matches with fixed-depth indexed sub-queries and vector pre-filtering, reducing query latency from 420ms to 28ms.",
              status: "Deployed to enterprise pipeline",
            },
          ].map((log) => (
            <div
              key={log.id}
              style={{
                border: "1px solid var(--border-rule)",
                background: "var(--bg-paper-wash)",
                padding: "20px 24px",
                fontFamily: "var(--font-mono)",
                fontSize: "0.8rem",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginBottom: "8px",
                  color: "var(--accent-orange)",
                  fontWeight: 600,
                }}
              >
                <span>[{log.id}]</span>
                <span style={{ color: "var(--text-muted)", fontWeight: 400 }}>{log.module}</span>
              </div>
              <div style={{ color: "var(--text-ink)", fontWeight: 600, marginBottom: "8px", fontFamily: "var(--font-serif)", fontSize: "1.05rem" }}>
                {log.problem}
              </div>
              <p style={{ color: "var(--text-muted)", fontSize: "0.85rem", lineHeight: 1.6, marginBottom: "12px", fontFamily: "var(--font-serif)" }}>
                {log.detail}
              </p>
              <div style={{ fontSize: "0.72rem", color: "var(--accent-cobalt)" }}>
                Resolution status: {log.status}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Currently Tinkering With Status Block */}
      <div
        style={{
          border: "1px solid var(--border-rule)",
          borderLeft: "3px solid var(--accent-orange)",
          background: "#FFFFFF",
          padding: "20px 24px",
          fontFamily: "var(--font-mono)",
          fontSize: "0.78rem",
        }}
      >
        <div style={{ textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--accent-orange)", fontWeight: 700, marginBottom: "8px" }}>
          Currently Tinkering With (Active Research &amp; Prototyping)
        </div>
        <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "8px", color: "var(--text-muted)" }}>
          <li style={{ display: "flex", gap: "8px" }}>
            <span style={{ color: "var(--text-ink)", fontWeight: 600 }}>01.</span>
            <span>Streaming WebRTC integration for bidirectional speech translation with continuous VAD (Voice Activity Detection).</span>
          </li>
          <li style={{ display: "flex", gap: "8px" }}>
            <span style={{ color: "var(--text-ink)", fontWeight: 600 }}>02.</span>
            <span>Kernel-level network interception via eBPF to route microservice calls into local development containers without sidecars.</span>
          </li>
          <li style={{ display: "flex", gap: "8px" }}>
            <span style={{ color: "var(--text-ink)", fontWeight: 600 }}>03.</span>
            <span>Cross-encoder distillation for faster SHAP attribution in explainable document retrieval.</span>
          </li>
        </ul>
      </div>
    </section>
  );
}
