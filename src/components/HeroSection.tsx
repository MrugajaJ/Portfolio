"use client";
import Typewriter from "./Typewriter";
import Reveal from "./Reveal";

const STATS = [
  { value: "600+", label: "LeetCode Problems" },
  { value: "9.73", label: "CGPA / 10" },
  { value: "97.31%", label: "F1 Score (Research)" },
  { value: "140k+", label: "Profiles Analyzed" },
];

const SOCIAL_LINKS = [
  {
    label: "GitHub",
    href: "https://github.com/MrugajaJ",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
      </svg>
    ),
    color: "#e8f4ff",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/mrugaja-joshi-975468288/",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
    color: "#0a66c2",
  },
  {
    label: "LeetCode",
    href: "https://leetcode.com/u/Mrugaja_Joshi/",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z" />
      </svg>
    ),
    color: "#ffa116",
  },
];

export default function HeroSection() {
  return (
    <section
      id="home"
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: "120px clamp(24px, 8vw, 120px) 80px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Decorative gradient orbs */}
      <div
        style={{
          position: "absolute",
          top: "15%",
          right: "10%",
          width: "500px",
          height: "500px",
          background:
            "radial-gradient(circle, rgba(180,77,255,0.12) 0%, transparent 70%)",
          pointerEvents: "none",
          animation: "float 8s ease-in-out infinite",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: "20%",
          left: "5%",
          width: "400px",
          height: "400px",
          background:
            "radial-gradient(circle, rgba(0,245,255,0.08) 0%, transparent 70%)",
          pointerEvents: "none",
          animation: "float 10s ease-in-out infinite reverse",
        }}
      />

      <div style={{ position: "relative", zIndex: 2, maxWidth: "900px" }}>
        {/* Terminal badge */}
        <Reveal delay={0}>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "10px",
              padding: "8px 16px",
              background: "rgba(0,245,255,0.06)",
              border: "1px solid rgba(0,245,255,0.2)",
              borderRadius: "100px",
              marginBottom: "32px",
              fontFamily: "var(--font-mono)",
              fontSize: "0.78rem",
              color: "var(--cyan)",
              letterSpacing: "0.1em",
            }}
          >
            <span
              style={{
                width: "8px",
                height: "8px",
                background: "var(--green)",
                borderRadius: "50%",
                boxShadow: "0 0 8px var(--green)",
                animation: "pulse-dot 2s infinite",
              }}
            />
            AVAILABLE FOR OPPORTUNITIES
          </div>
        </Reveal>

        {/* Greeting */}
        <Reveal delay={100}>
          <p
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "clamp(0.9rem, 2vw, 1.1rem)",
              color: "var(--cyan)",
              marginBottom: "12px",
              letterSpacing: "0.15em",
            }}
          >
            &gt; Hello, World! I&apos;m
          </p>
        </Reveal>

        {/* Name */}
        <Reveal delay={200}>
          <h1
            style={{
              fontSize: "clamp(3rem, 9vw, 7rem)",
              fontWeight: 900,
              lineHeight: 1,
              letterSpacing: "-0.03em",
              marginBottom: "8px",
              fontFamily: "var(--font-sans)",
            }}
          >
            <span className="gradient-text">Mrugaja</span>
            <br />
            <span style={{ color: "var(--text-primary)" }}>Joshi</span>
          </h1>
        </Reveal>

        {/* Typewriter role */}
        <Reveal delay={350}>
          <h2
            style={{
              fontSize: "clamp(1.1rem, 3vw, 1.8rem)",
              fontWeight: 400,
              color: "var(--text-secondary)",
              marginBottom: "28px",
              fontFamily: "var(--font-mono)",
              minHeight: "2.4rem",
            }}
          >
            <Typewriter
              lines={[
                "AI Infrastructure & Systems Engineer",
                "Co-Creator of Vyom-TTS (Hindi & Marathi 3B)",
                "AI Infrastructure Intern @ ATX Labs",
                "Founding SWE Intern @ Terrasun",
                "Deep Learning Researcher @ PICT Lab",
                "Kubernetes & Control Plane Builder (LocalMesh)",
                "600+ LeetCode Grinder: Java & Systems",
                "BE in ECE @ PICT Pune (GPA: 9.73/10)",
              ]}
              speed={50}
              pauseBetween={2000}
              style={{ color: "var(--cyan)" }}
            />
          </h2>
        </Reveal>

        {/* Bio */}
        <Reveal delay={450}>
          <p
            style={{
              maxWidth: "600px",
              fontSize: "clamp(0.95rem, 2vw, 1.1rem)",
              color: "var(--text-secondary)",
              lineHeight: 1.8,
              marginBottom: "48px",
              borderLeft: "2px solid var(--cyan-glow)",
              paddingLeft: "20px",
            }}
          >
            Engineering intelligent systems at the intersection of AI infrastructure,
            distributed systems, and deep learning. From multi-agent speech assistants
            and Kubernetes control planes to zero-shot intrusion detection, I build systems
            that scale reliably.
          </p>
        </Reveal>

        {/* CTA Buttons */}
        <Reveal delay={550}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "16px", marginBottom: "56px" }}>
            <a
              href="#projects"
              className="btn-primary"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              View My Work
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>
            <a href="#contact" className="btn-ghost"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              Get In Touch
            </a>
          </div>
        </Reveal>

        {/* Social links */}
        <Reveal delay={650}>
          <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
            <span
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.7rem",
                color: "var(--text-muted)",
                letterSpacing: "0.15em",
                textTransform: "uppercase",
              }}
            >
              Find me on
            </span>
            <div style={{ display: "flex", gap: "12px" }}>
              {SOCIAL_LINKS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.label}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    width: "40px",
                    height: "40px",
                    background: "var(--bg-glass)",
                    border: "1px solid rgba(255,255,255,0.08)",
                    borderRadius: "10px",
                    color: "var(--text-secondary)",
                    textDecoration: "none",
                    transition: "all 0.2s",
                    backdropFilter: "blur(8px)",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.color = s.color;
                    (e.currentTarget as HTMLElement).style.borderColor = s.color + "60";
                    (e.currentTarget as HTMLElement).style.transform = "translateY(-3px)";
                    (e.currentTarget as HTMLElement).style.boxShadow = `0 8px 24px ${s.color}30`;
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.color = "var(--text-secondary)";
                    (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.08)";
                    (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
                    (e.currentTarget as HTMLElement).style.boxShadow = "none";
                  }}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Stats row */}
        <Reveal delay={750}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(120px, 1fr))",
              gap: "20px",
              marginTop: "64px",
              paddingTop: "32px",
              borderTop: "1px solid rgba(255,255,255,0.05)",
              maxWidth: "600px",
            }}
          >
            {STATS.map((stat, i) => (
              <div key={i} style={{ textAlign: "center" }}>
                <div
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "clamp(1.4rem, 3vw, 2rem)",
                    fontWeight: 800,
                    background: "linear-gradient(135deg, var(--cyan), var(--purple))",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                    marginBottom: "4px",
                  }}
                >
                  {stat.value}
                </div>
                <div
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.65rem",
                    color: "var(--text-muted)",
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    lineHeight: 1.4,
                  }}
                >
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>

      {/* Scroll indicator */}
      <div
        style={{
          position: "absolute",
          bottom: "40px",
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "8px",
          opacity: 0.5,
          animation: "float 2.5s ease-in-out infinite",
          zIndex: 2,
        }}
      >
        <span
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "0.65rem",
            letterSpacing: "0.15em",
            color: "var(--text-secondary)",
            textTransform: "uppercase",
          }}
        >
          scroll
        </span>
        <div
          style={{
            width: "20px",
            height: "32px",
            border: "1.5px solid rgba(0,245,255,0.3)",
            borderRadius: "10px",
            display: "flex",
            justifyContent: "center",
            paddingTop: "6px",
          }}
        >
          <div
            style={{
              width: "3px",
              height: "6px",
              background: "var(--cyan)",
              borderRadius: "2px",
              animation: "float 1.5s ease-in-out infinite",
            }}
          />
        </div>
      </div>
    </section>
  );
}
