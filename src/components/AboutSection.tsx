"use client";
import Reveal from "./Reveal";

export default function AboutSection() {
  return (
    <section
      id="about"
      style={{
        padding: "120px clamp(24px, 8vw, 120px)",
        position: "relative",
      }}
    >
      <div style={{ maxWidth: "1000px", margin: "0 auto" }}>
        <Reveal>
          <span className="section-label">Background</span>
          <h2 className="section-title">
            About{" "}
            <span className="gradient-text">Me</span>
          </h2>
          <div className="divider" />
        </Reveal>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "48px",
            alignItems: "start",
          }}
          className="about-grid"
        >
          {/* Left: Text */}
          <Reveal delay={100} direction="left">
            <div>
              <div
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.72rem",
                  color: "var(--cyan)",
                  letterSpacing: "0.15em",
                  textTransform: "uppercase",
                  marginBottom: "24px",
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                }}
              >
                <span style={{ width: "20px", height: "1px", background: "var(--cyan)", display: "inline-block" }} />
                Who I Am
              </div>

              <p style={{ color: "var(--text-secondary)", lineHeight: 1.9, marginBottom: "20px", fontSize: "1rem" }}>
                I&apos;m <span style={{ color: "var(--cyan)", fontWeight: 600 }}>Mrugaja Joshi</span>, an
                Electronics & Computer Engineering student at{" "}
                <span style={{ color: "var(--purple)", fontWeight: 600 }}>PICT Pune</span> with a GPA of 9.73/10.
                I engineer intelligent systems at the intersection of AI infrastructure, distributed computing, and deep learning.
              </p>

              <p style={{ color: "var(--text-secondary)", lineHeight: 1.9, marginBottom: "20px", fontSize: "1rem" }}>
                Currently building high-throughput vLLM inference and multi-agent speech systems as an
                AI Infrastructure Intern at <span style={{ color: "var(--cyan)", fontWeight: 600 }}>ATX Labs</span>.
                Previously, I architected data pipelines at <span style={{ color: "var(--purple)", fontWeight: 600 }}>Terrasun Technologies</span>,
                built custom Kubernetes control planes (<span style={{ color: "var(--cyan)", fontWeight: 600 }}>LocalMesh</span>), and solved 600+ LeetCode problems in Java.
              </p>

              <p style={{ color: "var(--text-secondary)", lineHeight: 1.9, fontSize: "1rem" }}>
                My research at PICT Lab focuses on zero-shot cyber-attack anomaly detection across 140k+ profiles
                (achieving 97.31% F1 and conference paper acceptance) and privacy-preserving federated intrusion detection.
              </p>

              {/* Terminal decoration */}
              <div
                style={{
                  marginTop: "32px",
                  padding: "16px 20px",
                  background: "rgba(0,0,0,0.4)",
                  border: "1px solid rgba(0,245,255,0.15)",
                  borderRadius: "12px",
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.82rem",
                }}
              >
                <div style={{ color: "var(--text-muted)", marginBottom: "8px" }}>// Fun facts</div>
                <div style={{ color: "var(--green)", marginBottom: "4px" }}>
                  &gt; <span style={{ color: "var(--cyan)" }}>location</span>: Pune, Maharashtra, India
                </div>
                <div style={{ color: "var(--green)", marginBottom: "4px" }}>
                  &gt; <span style={{ color: "var(--cyan)" }}>degree</span>: BE ECE @ PICT (Expected 2027)
                </div>
                <div style={{ color: "var(--green)", marginBottom: "4px" }}>
                  &gt; <span style={{ color: "var(--cyan)" }}>cgpa</span>: 9.73 / 10.0
                </div>
                <div style={{ color: "var(--green)" }}>
                  &gt; <span style={{ color: "var(--cyan)" }}>status</span>:{" "}
                  <span style={{ color: "var(--green)", display: "inline-flex", alignItems: "center", gap: "6px" }}>
                    actively building
                    <span style={{ display: "inline-block", width: "7px", height: "7px", borderRadius: "50%", background: "var(--green)", boxShadow: "0 0 8px var(--green)", animation: "pulse-dot 1.5s infinite" }} />
                  </span>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right: Photo placeholder + Education card */}
          <Reveal delay={200} direction="right">
            <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
              {/* Photo */}
              <div
                style={{
                  width: "100%",
                  height: "380px",
                  background: "linear-gradient(135deg, rgba(0,245,255,0.06) 0%, rgba(180,77,255,0.06) 100%)",
                  border: "1px solid rgba(0,245,255,0.2)",
                  borderRadius: "20px",
                  position: "relative",
                  overflow: "hidden",
                }}
              >
                {/* Decorative rings (behind image) */}
                {[80, 120, 160].map((size, i) => (
                  <div
                    key={i}
                    style={{
                      position: "absolute",
                      width: `${size}px`,
                      height: `${size}px`,
                      border: "1px solid rgba(0,245,255,0.15)",
                      borderRadius: "50%",
                      top: "50%",
                      left: "50%",
                      transform: "translate(-50%, -50%)",
                      animation: `spin-slow ${8 + i * 4}s linear infinite ${i % 2 === 0 ? "" : "reverse"}`,
                      zIndex: 0,
                      pointerEvents: "none",
                    }}
                  />
                ))}

                {/* Real Photo */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/profile.jpg"
                  alt="Mrugaja Joshi"
                  style={{
                    position: "absolute",
                    inset: 0,
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    objectPosition: "50% 30%",
                    zIndex: 1,
                    borderRadius: "20px",
                  }}
                />
              </div>

              {/* Education card */}
              <div
                className="glass-card"
                style={{
                  padding: "24px 28px",
                  transition: "all 0.2s",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = "rgba(0,245,255,0.5)";
                  (e.currentTarget as HTMLElement).style.transform = "translateY(-4px)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = "rgba(0,245,255,0.25)";
                  (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
                }}
              >
                <div
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.68rem",
                    color: "var(--text-muted)",
                    letterSpacing: "0.15em",
                    textTransform: "uppercase",
                    marginBottom: "12px",
                  }}
                >
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" style={{ display: "inline", marginRight: "6px", verticalAlign: "middle" }}><path d="M12 3L1 9l11 6 9-4.91V17h2V9L12 3zM5 13.18v4L12 21l7-3.82v-4L12 17l-7-3.82z"/></svg>
                  Education
                </div>
                <div
                  style={{
                    fontWeight: 700,
                    fontSize: "1rem",
                    color: "var(--text-primary)",
                    marginBottom: "4px",
                  }}
                >
                  Pune Institute of Computer Technology
                </div>
                <div
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.82rem",
                    color: "var(--cyan)",
                    marginBottom: "12px",
                  }}
                >
                  BE in Electronics & Computer Engineering
                </div>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    paddingTop: "12px",
                    borderTop: "1px solid rgba(255,255,255,0.06)",
                  }}
                >
                  <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.75rem", color: "var(--text-muted)" }}>
                    Class of 2027
                  </div>
                  <div
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: "0.9rem",
                      fontWeight: 700,
                      color: "var(--purple)",
                    }}
                  >
                    GPA: 9.73 / 10
                  </div>
                </div>
                <div
                  style={{
                    marginTop: "12px",
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "6px",
                  }}
                >
                  {["DSA", "OOP", "Operating Systems", "DBMS", "Distributed Systems", "Computer Networks"].map((c) => (
                    <span key={c} className="tag" style={{ fontSize: "0.62rem", padding: "3px 9px" }}>
                      {c}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .about-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
