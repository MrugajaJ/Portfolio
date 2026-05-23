"use client";
import { useEffect, useRef, useState } from "react";

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const auraRef = useRef<HTMLDivElement>(null);
  const [hovering, setHovering] = useState(false);

  useEffect(() => {
    let mouseX = 0, mouseY = 0;
    let ringX = 0, ringY = 0;
    let auraX = 0, auraY = 0;

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      // Dot snaps instantly
      if (dotRef.current) {
        dotRef.current.style.left = mouseX + "px";
        dotRef.current.style.top = mouseY + "px";
      }
    };

    const animate = () => {
      // Ring follows with slight lag
      ringX += (mouseX - ringX) * 0.12;
      ringY += (mouseY - ringY) * 0.12;
      if (ringRef.current) {
        ringRef.current.style.left = ringX + "px";
        ringRef.current.style.top = ringY + "px";
      }
      // Aura follows with more lag for dreamy trail
      auraX += (mouseX - auraX) * 0.07;
      auraY += (mouseY - auraY) * 0.07;
      if (auraRef.current) {
        auraRef.current.style.left = auraX + "px";
        auraRef.current.style.top = auraY + "px";
      }
      requestAnimationFrame(animate);
    };

    const onMouseOver = (e: MouseEvent) => {
      const el = e.target as HTMLElement;
      if (
        el.tagName === "A" ||
        el.tagName === "BUTTON" ||
        el.closest("a") ||
        el.closest("button") ||
        el.classList.contains("hoverable")
      ) {
        setHovering(true);
      } else {
        setHovering(false);
      }
    };

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseover", onMouseOver);
    const raf = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseover", onMouseOver);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      {/* Glow aura — slowest, sits behind everything */}
      <div
        ref={auraRef}
        style={{
          position: "fixed",
          pointerEvents: "none",
          zIndex: 99996,
          transform: "translate(-50%, -50%)",
          width: hovering ? "200px" : "140px",
          height: hovering ? "200px" : "140px",
          borderRadius: "50%",
          background: hovering
            ? "radial-gradient(circle, rgba(180,77,255,0.20) 0%, rgba(255,45,120,0.10) 45%, transparent 70%)"
            : "radial-gradient(circle, rgba(0,245,255,0.14) 0%, rgba(180,77,255,0.07) 50%, transparent 70%)",
          filter: "blur(20px)",
          transition: "width 0.4s ease, height 0.4s ease, background 0.4s ease",
          mixBlendMode: "screen",
        }}
      />

      {/* Ring — medium lag, renders a rotating cybernetic snowflake/flower SVG! */}
      <div
        ref={ringRef}
        style={{
          position: "fixed",
          pointerEvents: "none",
          zIndex: 99998,
          transform: "translate(-50%, -50%)",
          width: hovering ? "64px" : "44px",
          height: hovering ? "64px" : "44px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          transition: "width 0.2s ease, height 0.2s ease, opacity 0.2s ease",
          opacity: hovering ? 1 : 0.7,
        }}
      >
        <svg
          viewBox="0 0 100 100"
          style={{
            width: "100%",
            height: "100%",
            animation: `spin-slow ${hovering ? "4s" : "8s"} linear infinite`,
            filter: `drop-shadow(0 0 4px ${hovering ? "var(--purple)" : "var(--cyan)"})`,
            transition: "filter 0.2s ease",
          }}
        >
          {/* Detailed abstract high-tech geometric flower / snowflake */}
          {/* Center node */}
          <circle cx="50" cy="50" r="4" fill={hovering ? "var(--purple)" : "var(--cyan)"} />
          
          {/* Inner ring */}
          <circle cx="50" cy="50" r="12" fill="none" stroke={hovering ? "var(--purple)" : "var(--cyan)"} strokeWidth="1" strokeDasharray="3, 3" />
          
          {/* 6 radial fractal petals/arms */}
          {[0, 60, 120, 180, 240, 300].map((angle, i) => (
            <g key={i} transform={`rotate(${angle} 50 50)`}>
              {/* Petal backbone */}
              <line x1="50" y1="50" x2="50" y2="15" stroke={hovering ? "var(--purple)" : "var(--cyan)"} strokeWidth="1.5" />
              
              {/* Branching connections (fractal snowflake tips) */}
              <line x1="50" y1="35" x2="40" y2="25" stroke={hovering ? "var(--purple)" : "var(--cyan)"} strokeWidth="1" />
              <line x1="50" y1="35" x2="60" y2="25" stroke={hovering ? "var(--purple)" : "var(--cyan)"} strokeWidth="1" />
              
              <line x1="50" y1="23" x2="44" y2="17" stroke={hovering ? "var(--purple)" : "var(--cyan)"} strokeWidth="1" />
              <line x1="50" y1="23" x2="56" y2="17" stroke={hovering ? "var(--purple)" : "var(--cyan)"} strokeWidth="1" />
              
              {/* Node points */}
              <circle cx="50" cy="15" r="2.5" fill={hovering ? "var(--pink)" : "var(--purple)"} />
              <circle cx="40" cy="25" r="1.5" fill={hovering ? "var(--cyan)" : "var(--purple)"} />
              <circle cx="60" cy="25" r="1.5" fill={hovering ? "var(--cyan)" : "var(--purple)"} />
            </g>
          ))}
        </svg>
      </div>

      {/* Dot — instant, on top */}
      <div
        ref={dotRef}
        style={{
          position: "fixed",
          pointerEvents: "none",
          zIndex: 99999,
          transform: "translate(-50%, -50%)",
          width: "8px",
          height: "8px",
          borderRadius: "50%",
          background: "var(--cyan)",
          boxShadow: "0 0 10px var(--cyan), 0 0 20px rgba(0,245,255,0.4)",
        }}
      />
    </>
  );
}
