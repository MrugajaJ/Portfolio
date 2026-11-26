"use client";
import React, { useState } from "react";

export default function ReferencesSection() {
  const [copied, setCopied] = useState(false);

  const bibtex = `@article{joshi2026notebook,
  author = {Joshi, Mrugaja},
  title = {Engineering Distributed Control Planes, Indic Voice Models, and Empirical Anomaly Detectors},
  journal = {Mrugaja Joshi Research Notebook},
  year = {2026},
  institution = {Pune Institute of Computer Technology & ATX Labs},
  url = {https://github.com/MrugajaJ}
}`;

  const copyBibtex = () => {
    navigator.clipboard.writeText(bibtex);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <footer id="contact" style={{ margin: "56px 0 96px 0", borderTop: "2px solid var(--border-rule-dark)", paddingTop: "32px" }}>
      <div className="paper-section-title">References &amp; Correspondence</div>
      <h2 className="paper-section-heading">Citations, Correspondence &amp; Contact</h2>

      <div className="distill-grid">
        <div className="distill-main">
          {/* Formal bibliography */}
          <div style={{ marginBottom: "36px" }}>
            <h3 style={{ fontFamily: "var(--font-mono)", fontSize: "0.8rem", textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--accent-orange)", marginBottom: "16px" }}>
              Formal References
            </h3>
            <ol style={{ paddingLeft: "18px", fontFamily: "var(--font-serif)", fontSize: "0.95rem", lineHeight: 1.7, color: "var(--text-ink)" }}>
              <li style={{ marginBottom: "10px" }}>
                Joshi, Mrugaja et al. <em>Zero-Shot Network Intrusion Detection via Latent Representation and Density Clustering</em>. In Proceedings of PICT Annual Research Conference, 2026.
              </li>
              <li style={{ marginBottom: "10px" }}>
                ATX Labs. <em>Vyom-TTS: Open-Weights Indic Neural Speech Synthesis at 3B Parameters (Hindi and Marathi)</em>. Hugging Face Hub, 2026.
              </li>
              <li style={{ marginBottom: "10px" }}>
                Joshi, Mrugaja et al. <em>Aspira: Intelligent Conversational Career Counseling System</em>. Registered Software Copyright, Government of India, Diary No. 19284/2025-CO/SW, 2025.
              </li>
              <li style={{ marginBottom: "10px" }}>
                Joshi, Mrugaja. <em>LocalMesh: In-Cluster Control Planes and Bidirectional gRPC Tunnels for Microservice Testing</em>. Open Source Systems Architecture Report, 2026.
              </li>
            </ol>
          </div>

          {/* BibTeX citation box */}
          <div style={{ marginBottom: "36px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: "8px" }}>
              <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.75rem", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.08em", fontWeight: 600 }}>
                Cite this Notebook (BibTeX)
              </span>
              <button
                onClick={copyBibtex}
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.7rem",
                  background: "#FFFFFF",
                  border: "1px solid var(--border-rule)",
                  padding: "4px 8px",
                  cursor: "pointer",
                  color: "var(--text-ink)",
                }}
              >
                {copied ? "Copied to Clipboard!" : "Copy BibTeX"}
              </button>
            </div>
            <pre
              style={{
                background: "var(--bg-paper-wash)",
                border: "1px solid var(--border-rule)",
                padding: "16px",
                fontFamily: "var(--font-mono)",
                fontSize: "0.74rem",
                color: "var(--text-ink)",
                lineHeight: 1.5,
                overflowX: "auto",
              }}
            >
              {bibtex}
            </pre>
          </div>

          {/* Correspondence & Contact card */}
          <div
            style={{
              background: "#FFFFFF",
              border: "1px solid var(--border-rule)",
              padding: "24px",
            }}
          >
            <h3 style={{ fontFamily: "var(--font-mono)", fontSize: "0.8rem", textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--accent-orange)", marginBottom: "12px" }}>
              Author Correspondence
            </h3>
            <p style={{ fontSize: "0.95rem", color: "var(--text-muted)", marginBottom: "16px" }}>
              Available for technical inquiries, research collaborations, and engineering roles in AI infrastructure,
              distributed systems, and deep learning pipelines.
            </p>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
                gap: "12px",
                fontFamily: "var(--font-mono)",
                fontSize: "0.76rem",
              }}
            >
              <div>
                <span style={{ color: "var(--text-faint)" }}>Email:</span><br />
                <a href="mailto:joshimrugaja.1184@gmail.com" style={{ fontWeight: 600 }}>
                  joshimrugaja.1184@gmail.com
                </a>
              </div>
              <div>
                <span style={{ color: "var(--text-faint)" }}>Telephone:</span><br />
                <a href="tel:+918390992073" style={{ fontWeight: 600 }}>
                  +91 83909 92073
                </a>
              </div>
              <div>
                <span style={{ color: "var(--text-faint)" }}>Location:</span><br />
                <span style={{ color: "var(--text-ink)", fontWeight: 600 }}>
                  Pune, Maharashtra, India
                </span>
              </div>
              <div>
                <span style={{ color: "var(--text-faint)" }}>Curriculum Vitae:</span><br />
                <a href="/Resume_MrugajaNitinJoshi_AI.pdf" target="_blank" rel="noreferrer" style={{ fontWeight: 600 }}>
                  Download Full Resume PDF ↗
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Tufte Margin Sidenote for References */}
        <aside className="distill-margin">
          <div className="sidenote">
            <span className="sidenote-num">[2]</span>
            <strong>Licensing &amp; Open Access:</strong>
            <div style={{ marginTop: "6px" }}>
              All code and model weights mentioned herein are open-source under MIT or Apache 2.0 licenses
              unless otherwise noted. Software copyright registered with the Copyright Office, Government of India.
            </div>
          </div>
        </aside>
      </div>
    </footer>
  );
}
