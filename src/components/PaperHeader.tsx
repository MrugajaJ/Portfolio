"use client";
import React from "react";

export default function PaperHeader() {
  return (
    <header style={{ marginBottom: "48px" }}>
      {/* Top Academic Journal Masthead */}
      <div
        style={{
          borderBottom: "2px solid var(--border-rule-dark)",
          paddingBottom: "12px",
          marginBottom: "28px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "baseline",
          flexWrap: "wrap",
          gap: "8px",
          fontFamily: "var(--font-mono)",
          fontSize: "0.72rem",
          color: "var(--text-muted)",
          letterSpacing: "0.08em",
          textTransform: "uppercase",
        }}
      >
        <div>
          <span style={{ color: "var(--accent-orange)", fontWeight: 700 }}>
            Distill Style Lab Notebook
          </span>{" "}
          | Vol. 2026, Issue 4
        </div>
        <div>
          Published: Pune, India | Updated: November 2026
        </div>
      </div>

      {/* Main Title */}
      <h1
        style={{
          fontSize: "clamp(2rem, 5vw, 3.1rem)",
          fontWeight: 500,
          lineHeight: 1.15,
          letterSpacing: "-0.02em",
          color: "var(--text-ink)",
          marginBottom: "16px",
        }}
      >
        Engineering Distributed Control Planes, Indic Voice Models, and Empirical Anomaly Detectors
      </h1>

      {/* Subtitle */}
      <p
        style={{
          fontFamily: "var(--font-serif)",
          fontSize: "1.25rem",
          fontStyle: "italic",
          color: "var(--text-muted)",
          lineHeight: 1.4,
          marginBottom: "28px",
        }}
      >
        A compiled notebook detailing systems architecture, machine learning experiments, and operational lessons from production infrastructure.
      </p>

      {/* Authors & Affiliation Row */}
      <div
        style={{
          borderTop: "1px solid var(--border-rule)",
          borderBottom: "1px solid var(--border-rule)",
          padding: "16px 0",
          marginBottom: "36px",
          fontFamily: "var(--font-mono)",
          fontSize: "0.78rem",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: "16px",
        }}
      >
        <div>
          <div style={{ color: "var(--text-faint)", textTransform: "uppercase", fontSize: "0.68rem" }}>
            Author &amp; Investigator
          </div>
          <div style={{ fontWeight: 700, color: "var(--text-ink)", fontSize: "0.95rem" }}>
            Mrugaja Joshi
          </div>
          <div style={{ color: "var(--text-muted)" }}>joshimrugaja.1184@gmail.com</div>
        </div>

        <div>
          <div style={{ color: "var(--text-faint)", textTransform: "uppercase", fontSize: "0.68rem" }}>
            Academic Affiliation
          </div>
          <div style={{ fontWeight: 600, color: "var(--text-ink)" }}>
            PICT Pune (BE, ECE)
          </div>
          <div style={{ color: "var(--text-muted)" }}>
            GPA: 9.73 / 10.0 (Class of 2027)
          </div>
        </div>

        <div>
          <div style={{ color: "var(--text-faint)", textTransform: "uppercase", fontSize: "0.68rem" }}>
            Industry Role
          </div>
          <div style={{ fontWeight: 600, color: "var(--text-ink)" }}>
            ATX Labs
          </div>
          <div style={{ color: "var(--text-muted)" }}>
            AI Infrastructure Intern (Speech &amp; vLLM)
          </div>
        </div>

        <div>
          <div style={{ color: "var(--text-faint)", textTransform: "uppercase", fontSize: "0.68rem" }}>
            Research Group
          </div>
          <div style={{ fontWeight: 600, color: "var(--text-ink)" }}>
            PICT Research Lab
          </div>
          <div style={{ color: "var(--text-muted)" }}>
            Deep Learning &amp; Anomaly Detection
          </div>
        </div>
      </div>

      {/* Quick Action Navigation Bar */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "12px",
          marginBottom: "36px",
          fontFamily: "var(--font-mono)",
          fontSize: "0.75rem",
        }}
      >
        <a
          href="/Resume_MrugajaNitinJoshi_AI.pdf"
          target="_blank"
          rel="noreferrer"
          style={{
            background: "var(--text-ink)",
            color: "#FFFFFF",
            padding: "6px 14px",
            textDecoration: "none",
            display: "inline-flex",
            alignItems: "center",
            gap: "6px",
          }}
        >
          <span>PDF Resume</span> ↗
        </a>
        <a
          href="https://github.com/MrugajaJ"
          target="_blank"
          rel="noreferrer"
          style={{
            background: "var(--bg-paper-wash)",
            color: "var(--text-ink)",
            border: "1px solid var(--border-rule)",
            padding: "6px 14px",
            textDecoration: "none",
          }}
        >
          GitHub (@MrugajaJ) ↗
        </a>
        <a
          href="https://huggingface.co/atx-labs"
          target="_blank"
          rel="noreferrer"
          style={{
            background: "var(--bg-paper-wash)",
            color: "var(--text-ink)",
            border: "1px solid var(--border-rule)",
            padding: "6px 14px",
            textDecoration: "none",
          }}
        >
          Hugging Face Models ↗
        </a>
        <a
          href="https://www.linkedin.com/in/mrugaja-joshi-975468288/"
          target="_blank"
          rel="noreferrer"
          style={{
            background: "var(--bg-paper-wash)",
            color: "var(--text-ink)",
            border: "1px solid var(--border-rule)",
            padding: "6px 14px",
            textDecoration: "none",
          }}
        >
          LinkedIn ↗
        </a>
        <a
          href="https://leetcode.com/u/Mrugaja_Joshi/"
          target="_blank"
          rel="noreferrer"
          style={{
            background: "var(--bg-paper-wash)",
            color: "var(--text-ink)",
            border: "1px solid var(--border-rule)",
            padding: "6px 14px",
            textDecoration: "none",
          }}
        >
          LeetCode (600+) ↗
        </a>
      </div>

      {/* Abstract Section with Tufte Layout */}
      <div className="distill-grid">
        <div className="distill-main">
          <div
            style={{
              background: "#FFFFFF",
              border: "1px solid var(--border-rule)",
              borderTop: "2px solid var(--accent-orange)",
              padding: "24px 28px",
              fontFamily: "var(--font-serif)",
              fontSize: "1.02rem",
              lineHeight: 1.7,
              color: "var(--text-ink)",
              boxShadow: "none",
            }}
          >
            <div
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.75rem",
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: "0.1em",
                color: "var(--accent-orange)",
                marginBottom: "8px",
              }}
            >
              Abstract
            </div>
            <p style={{ margin: 0 }}>
              This research notebook compiles systems architecture and empirical machine learning
              projects completed between 2024 and 2026. The investigations focus on three central
              engineering challenges: synthesizing high-fidelity Indic speech with sub-second response
              budgets (Vyom-TTS), proxying live cluster traffic directly into developer host ports via custom
              Kubernetes control planes (LocalMesh), and identifying zero-day cyber attacks across 140,000+
              network profiles through unsupervised latent autoencoding (F1-score 97.31%). Rather than
              treating machine learning as isolated inference scripts, these projects emphasize end-to-end
              distributed orchestration, explainability layers, and reproducible operational reliability.
            </p>
          </div>
        </div>

        {/* Margin Sidenote for Abstract */}
        <aside className="distill-margin">
          <div className="sidenote">
            <span className="sidenote-num">[1]</span>
            <strong>Document Overview:</strong>
            <div style={{ marginTop: "6px" }}>
              Sections follow an academic structure: professional appointments and technical index (§ 1),
              selected architectural case studies (§ 2), lab notes with failure curves (§ 3), peer-reviewed
              research (§ 4), and interactive latent space exploration (§ 5).
            </div>
          </div>
        </aside>
      </div>
    </header>
  );
}
