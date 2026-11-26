"use client";
import React from "react";

export default function ResearchArticlesSection() {
  return (
    <section id="research" style={{ margin: "56px 0" }}>
      <div className="paper-section-title">§ 4. Empirical Research</div>
      <h2 className="paper-section-heading">Peer-Reviewed &amp; Laboratory Investigations</h2>

      <p style={{ color: "var(--text-muted)", fontSize: "1.02rem", marginBottom: "36px" }}>
        Systematic empirical studies conducted at PICT Research Lab exploring unsupervised anomaly
        detection, zero-shot generalization, and federated learning topologies.
      </p>

      <div style={{ display: "flex", flexDirection: "column", gap: "40px" }}>
        {/* Research Study 1 */}
        <article style={{ borderTop: "1px solid var(--border-rule)", paddingTop: "24px" }}>
          <div className="distill-grid">
            <div className="distill-main">
              <div
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.74rem",
                  color: "var(--accent-orange)",
                  fontWeight: 600,
                  marginBottom: "4px",
                }}
              >
                Paper 4.1 | PICT Research Lab (Conference Paper Accepted)
              </div>
              <h3 style={{ fontSize: "1.35rem", fontWeight: 600, marginBottom: "8px" }}>
                Zero-Shot Network Intrusion Detection via Latent Autoencoding &amp; HDBSCAN Clustering
              </h3>
              <p style={{ color: "var(--text-muted)", fontSize: "0.95rem", lineHeight: 1.65 }}>
                Supervised intrusion detectors fail when confronted with zero-day attacks unseen in the
                training distribution. In this study, we evaluated an unsupervised anomaly pipeline on
                140,000+ network flow records. By compressing high-dimensional flows into a latent
                representation with a deep autoencoder and applying UMAP dimensionality reduction with
                HDBSCAN density clustering, the system isolated novel attack vectors without labeled
                exemplars, achieving an F1-score of 97.31%.
              </p>

              <div
                style={{
                  background: "#FFFFFF",
                  border: "1px solid var(--border-rule)",
                  padding: "12px 16px",
                  display: "flex",
                  gap: "24px",
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.78rem",
                  marginTop: "12px",
                }}
              >
                <div>
                  <span style={{ color: "var(--text-muted)" }}>Profiles Analyzed:</span>{" "}
                  <strong>140,000+</strong>
                </div>
                <div>
                  <span style={{ color: "var(--text-muted)" }}>F1-Score:</span>{" "}
                  <strong style={{ color: "var(--accent-orange)" }}>97.31%</strong>
                </div>
                <div>
                  <span style={{ color: "var(--text-muted)" }}>Status:</span>{" "}
                  <strong>Conference Accepted</strong>
                </div>
              </div>
            </div>

            <aside className="distill-margin">
              <div className="sidenote">
                <div style={{ fontWeight: 600, color: "var(--text-ink)", marginBottom: "4px" }}>
                  Methodology Notes
                </div>
                <div>• Autoencoder latent dim: 16</div>
                <div>• UMAP n_neighbors: 30, min_dist: 0.1</div>
                <div>• Metric: Cosine flow distance</div>
                <div>• Dataset: CIC-IDS benchmark</div>
              </div>
            </aside>
          </div>
        </article>

        {/* Research Study 2 */}
        <article style={{ borderTop: "1px solid var(--border-rule)", paddingTop: "24px" }}>
          <div className="distill-grid">
            <div className="distill-main">
              <div
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.74rem",
                  color: "var(--accent-orange)",
                  fontWeight: 600,
                  marginBottom: "4px",
                }}
              >
                Paper 4.2 | PICT Research Lab (Ongoing Investigation)
              </div>
              <h3 style={{ fontSize: "1.35rem", fontWeight: 600, marginBottom: "8px" }}>
                Comparative Sequence Modeling in Federated Intrusion Detection
              </h3>
              <p style={{ color: "var(--text-muted)", fontSize: "0.95rem", lineHeight: 1.65 }}>
                Decentralized anomaly detection across independent network nodes requires models that
                converge under non-identical (non-IID) data distributions while preserving privacy. This
                investigation conducts a systematic comparative analysis between Gated Recurrent Units
                (GRU) and Temporal Convolutional Networks (TCN) within a FedAvg framework, tracking
                temporal packet sequencing accuracy and federated gradient drift.
              </p>

              <div
                style={{
                  background: "#FFFFFF",
                  border: "1px solid var(--border-rule)",
                  padding: "12px 16px",
                  display: "flex",
                  gap: "24px",
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.78rem",
                  marginTop: "12px",
                }}
              >
                <div>
                  <span style={{ color: "var(--text-muted)" }}>GRU Accuracy:</span>{" "}
                  <strong style={{ color: "var(--accent-orange)" }}>99.96%</strong>
                </div>
                <div>
                  <span style={{ color: "var(--text-muted)" }}>Aggregation:</span>{" "}
                  <strong>Federated Averaging</strong>
                </div>
              </div>
            </div>

            <aside className="distill-margin">
              <div className="sidenote">
                <div style={{ fontWeight: 600, color: "var(--text-ink)", marginBottom: "4px" }}>
                  Convergence Note
                </div>
                <div>
                  Client non-IID skew introduces gradient divergence when local batch sizes fall below 64.
                  Weight decay of 1e-4 stabilized global rounds.
                </div>
              </div>
            </aside>
          </div>
        </article>

        {/* Research Study 3 */}
        <article style={{ borderTop: "1px solid var(--border-rule)", paddingTop: "24px" }}>
          <div className="distill-grid">
            <div className="distill-main">
              <div
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.74rem",
                  color: "var(--accent-orange)",
                  fontWeight: 600,
                  marginBottom: "4px",
                }}
              >
                Project 4.3 | Assistive Computer Vision
              </div>
              <h3 style={{ fontSize: "1.35rem", fontWeight: 600, marginBottom: "8px" }}>
                Real-Time Indian Sign Language Interpreter with Skeletal Tracking
              </h3>
              <p style={{ color: "var(--text-muted)", fontSize: "0.95rem", lineHeight: 1.65 }}>
                Building accessible communication interfaces for the estimated two million Indian Sign
                Language (ISL) users requires edge-compatible computer vision. We built a low-latency hand
                pose classifier pairing MediaPipe skeletal point extraction with NLP gesture normalization,
                achieving real-time inference on lightweight hardware without cloud dependencies.
              </p>
            </div>

            <aside className="distill-margin">
              <div className="sidenote">
                <div style={{ fontWeight: 600, color: "var(--text-ink)", marginBottom: "4px" }}>
                  Target Population
                </div>
                <div>Over 2 million ISL communicators across India. Runs at 30 FPS on standard webcams.</div>
              </div>
            </aside>
          </div>
        </article>
      </div>
    </section>
  );
}
