"use client";
import React, { useEffect, useRef, useState, useCallback } from "react";

interface DataPoint {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  cluster: number;
  clusterName: string;
  label: string;
  zRaw: [number, number, number];
}

const CLUSTERS = [
  { name: "Indic Audio (Vyom-TTS)", color: "#FF4F00", cx: -0.5, cy: -0.4 },
  { name: "Zero-Shot Anomaly (PICT Lab)", color: "#1A1918", cx: 0.55, cy: -0.35 },
  { name: "Control Plane (LocalMesh)", color: "#0047AB", cx: -0.35, cy: 0.45 },
  { name: "Graph RAG (FalkorDB / CORAG)", color: "#5C5852", cx: 0.45, cy: 0.4 },
];

export default function EmbeddingExplorer() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [numClusters, setNumClusters] = useState(4);
  const [variance, setVariance] = useState(0.18);
  const [noiseLevel, setNoiseLevel] = useState(0.08);
  const [metric, setMetric] = useState<"euclidean" | "cosine">("euclidean");
  const [hoveredPoint, setHoveredPoint] = useState<DataPoint | null>(null);
  const [seed, setSeed] = useState(42);
  const [isRunning, setIsRunning] = useState(true);

  const pointsRef = useRef<DataPoint[]>([]);

  // Generate synthetic projected embeddings based on parameters
  const generatePoints = useCallback(() => {
    const pts: DataPoint[] = [];
    let id = 0;
    const pointsPerCluster = 35;

    for (let c = 0; c < numClusters; c++) {
      const cluster = CLUSTERS[c % CLUSTERS.length];
      for (let i = 0; i < pointsPerCluster; i++) {
        // Box-Muller transform for normal distribution
        const u1 = Math.max(1e-6, Math.random());
        const u2 = Math.random();
        const randStdNormal = Math.sqrt(-2.0 * Math.log(u1)) * Math.cos(2.0 * Math.PI * u2);
        const randStdNormal2 = Math.sqrt(-2.0 * Math.log(u1)) * Math.sin(2.0 * Math.PI * u2);

        const x = cluster.cx + randStdNormal * variance;
        const y = cluster.cy + randStdNormal2 * variance;

        pts.push({
          id: id++,
          x,
          y,
          vx: (Math.random() - 0.5) * 0.002,
          vy: (Math.random() - 0.5) * 0.002,
          cluster: c,
          clusterName: cluster.name,
          label: `${cluster.name.split(" ")[0]}_vec_${i}`,
          zRaw: [
            parseFloat((x * 2.1).toFixed(3)),
            parseFloat((y * 1.8).toFixed(3)),
            parseFloat((randStdNormal * 0.7).toFixed(3)),
          ],
        });
      }
    }

    // Add noise points
    const noiseCount = Math.floor(noiseLevel * 120);
    for (let i = 0; i < noiseCount; i++) {
      const x = (Math.random() - 0.5) * 1.8;
      const y = (Math.random() - 0.5) * 1.6;
      pts.push({
        id: id++,
        x,
        y,
        vx: (Math.random() - 0.5) * 0.003,
        vy: (Math.random() - 0.5) * 0.003,
        cluster: -1,
        clusterName: "Out-of-Distribution Noise",
        label: `ood_noise_${i}`,
        zRaw: [
          parseFloat((x * 2.1).toFixed(3)),
          parseFloat((y * 1.8).toFixed(3)),
          parseFloat(((Math.random() - 0.5) * 2).toFixed(3)),
        ],
      });
    }

    pointsRef.current = pts;
  }, [numClusters, variance, noiseLevel]);

  useEffect(() => {
    generatePoints();
  }, [generatePoints, seed]);

  // Canvas render loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;

    const render = () => {
      const width = canvas.width;
      const height = canvas.height;

      ctx.clearRect(0, 0, width, height);

      // Background paper color
      ctx.fillStyle = "#F4F1EA";
      ctx.fillRect(0, 0, width, height);

      // Coordinate axes
      const cx = width / 2;
      const cy = height / 2;
      const scale = Math.min(width, height) * 0.42;

      ctx.strokeStyle = "#D6D1C4";
      ctx.lineWidth = 1;
      ctx.setLineDash([3, 3]);

      // Grid crosshairs
      ctx.beginPath();
      ctx.moveTo(0, cy);
      ctx.lineTo(width, cy);
      ctx.moveTo(cx, 0);
      ctx.lineTo(cx, height);
      ctx.stroke();

      // Tick markers
      ctx.setLineDash([]);
      ctx.fillStyle = "#8E8980";
      ctx.font = "10px JetBrains Mono, monospace";
      ctx.fillText("-1.0", 12, cy - 6);
      ctx.fillText("+1.0", width - 36, cy - 6);
      ctx.fillText("+1.0", cx + 8, 16);
      ctx.fillText("-1.0", cx + 8, height - 10);
      ctx.fillText("z₁", width - 20, cy + 16);
      ctx.fillText("z₂", cx - 20, 20);

      // Draw cluster centroids
      for (let c = 0; c < numClusters; c++) {
        const cluster = CLUSTERS[c % CLUSTERS.length];
        const screenX = cx + cluster.cx * scale;
        const screenY = cy + cluster.cy * scale;

        // Faint boundary ring
        ctx.strokeStyle = "#D6D1C4";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(screenX, screenY, variance * scale * 1.8, 0, Math.PI * 2);
        ctx.stroke();

        // Centroid marker (+)
        ctx.strokeStyle = cluster.color;
        ctx.lineWidth = 1.5;
        const s = 6;
        ctx.beginPath();
        ctx.moveTo(screenX - s, screenY);
        ctx.lineTo(screenX + s, screenY);
        ctx.moveTo(screenX, screenY - s);
        ctx.lineTo(screenX, screenY + s);
        ctx.stroke();
      }

      const pts = pointsRef.current;

      // Soft physical drift if running
      if (isRunning) {
        for (const p of pts) {
          p.x += p.vx;
          p.y += p.vy;
          // Boundary bounce
          if (p.x < -0.95 || p.x > 0.95) p.vx *= -1;
          if (p.y < -0.95 || p.y > 0.95) p.vy *= -1;
        }
      }

      // Draw connections for hovered point
      if (hoveredPoint) {
        const hx = cx + hoveredPoint.x * scale;
        const hy = cy + hoveredPoint.y * scale;

        // Find 5 nearest neighbors
        const neighbors = pts
          .filter((p) => p.id !== hoveredPoint.id)
          .map((p) => {
            const dx = p.x - hoveredPoint.x;
            const dy = p.y - hoveredPoint.y;
            const dist = metric === "euclidean" ? Math.hypot(dx, dy) : 1 - (p.x * hoveredPoint.x + p.y * hoveredPoint.y) / (Math.hypot(p.x, p.y) * Math.hypot(hoveredPoint.x, hoveredPoint.y) + 1e-6);
            return { p, dist };
          })
          .sort((a, b) => a.dist - b.dist)
          .slice(0, 5);

        ctx.strokeStyle = "rgba(255, 79, 0, 0.45)";
        ctx.lineWidth = 1;
        ctx.setLineDash([2, 2]);
        for (const n of neighbors) {
          const nx = cx + n.p.x * scale;
          const ny = cy + n.p.y * scale;
          ctx.beginPath();
          ctx.moveTo(hx, hy);
          ctx.lineTo(nx, ny);
          ctx.stroke();
        }
        ctx.setLineDash([]);
      }

      // Draw points
      for (const p of pts) {
        const px = cx + p.x * scale;
        const py = cy + p.y * scale;

        const isHovered = hoveredPoint?.id === p.id;
        const isClusterPoint = p.cluster >= 0;
        const color = isClusterPoint ? CLUSTERS[p.cluster % CLUSTERS.length].color : "#5C5852";

        ctx.fillStyle = isHovered ? "#FF4F00" : color;
        ctx.beginPath();
        if (isHovered) {
          ctx.arc(px, py, 6, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = "#1A1918";
          ctx.lineWidth = 1.5;
          ctx.stroke();
        } else {
          ctx.arc(px, py, isClusterPoint ? 3.5 : 2.5, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      animId = requestAnimationFrame(render);
    };

    render();

    return () => cancelAnimationFrame(animId);
  }, [numClusters, variance, metric, isRunning, hoveredPoint]);

  // Handle mouse hover
  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    const width = canvas.width;
    const height = canvas.height;
    const cx = width / 2;
    const cy = height / 2;
    const scale = Math.min(width, height) * 0.42;

    let closest: DataPoint | null = null;
    let minDist = 16;

    for (const p of pointsRef.current) {
      const px = cx + p.x * scale;
      const py = cy + p.y * scale;
      const d = Math.hypot(px - mouseX, py - mouseY);
      if (d < minDist) {
        minDist = d;
        closest = p;
      }
    }

    setHoveredPoint(closest);
  };

  return (
    <div
      style={{
        border: "1px solid var(--border-rule)",
        background: "var(--bg-paper-wash)",
        padding: "24px",
        margin: "32px 0 40px 0",
      }}
    >
      {/* Header bar */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "baseline",
          borderBottom: "1px solid var(--border-rule)",
          paddingBottom: "12px",
          marginBottom: "16px",
          flexWrap: "wrap",
          gap: "8px",
        }}
      >
        <div>
          <span
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "0.72rem",
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: "0.1em",
              color: "var(--accent-orange)",
              marginRight: "8px",
            }}
          >
            Figure 1.
          </span>
          <span
            style={{
              fontFamily: "var(--font-serif)",
              fontSize: "1.05rem",
              fontStyle: "italic",
              color: "var(--text-ink)",
            }}
          >
            Interactive Latent Space & Embedding Cluster Visualizer
          </span>
        </div>
        <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.72rem", color: "var(--text-muted)" }}>
          Synthetic 2D projection | Total points: {pointsRef.current.length}
        </div>
      </div>

      {/* Main interactive row */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 240px",
          gap: "24px",
          alignItems: "start",
        }}
        className="canvas-layout-grid"
      >
        {/* Canvas */}
        <div style={{ position: "relative" }}>
          <canvas
            ref={canvasRef}
            width={640}
            height={380}
            onMouseMove={handleMouseMove}
            onMouseLeave={() => setHoveredPoint(null)}
            style={{
              width: "100%",
              height: "auto",
              display: "block",
              background: "#F4F1EA",
              border: "1px solid var(--border-rule)",
              cursor: "crosshair",
            }}
          />

          {/* Point Inspector readout */}
          <div
            style={{
              marginTop: "8px",
              padding: "8px 12px",
              background: "#FFFFFF",
              border: "1px solid var(--border-rule)",
              fontFamily: "var(--font-mono)",
              fontSize: "0.72rem",
              color: "var(--text-ink)",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              minHeight: "36px",
            }}
          >
            {hoveredPoint ? (
              <>
                <div>
                  <span style={{ color: "var(--accent-orange)", fontWeight: 600 }}>
                    {hoveredPoint.label}
                  </span>{" "}
                  <span style={{ color: "var(--text-muted)" }}>
                    ({hoveredPoint.clusterName})
                  </span>
                </div>
                <div>
                  coord: <code>[{hoveredPoint.zRaw.join(", ")}]</code>
                </div>
              </>
            ) : (
              <span style={{ color: "var(--text-muted)", fontStyle: "italic" }}>
                Hover cursor over any point to inspect latent coordinates and topological neighbors
              </span>
            )}
          </div>
        </div>

        {/* Controls sidebar */}
        <div
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "0.75rem",
            display: "flex",
            flexDirection: "column",
            gap: "16px",
          }}
        >
          {/* Variance Slider */}
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "4px" }}>
              <span style={{ color: "var(--text-muted)" }}>Cluster Spread (σ):</span>
              <span style={{ fontWeight: 600 }}>{variance.toFixed(2)}</span>
            </div>
            <input
              type="range"
              min="0.05"
              max="0.4"
              step="0.01"
              value={variance}
              onChange={(e) => setVariance(parseFloat(e.target.value))}
            />
          </div>

          {/* Noise Slider */}
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "4px" }}>
              <span style={{ color: "var(--text-muted)" }}>OOD Noise Ratio:</span>
              <span style={{ fontWeight: 600 }}>{(noiseLevel * 100).toFixed(0)}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="0.3"
              step="0.02"
              value={noiseLevel}
              onChange={(e) => setNoiseLevel(parseFloat(e.target.value))}
            />
          </div>

          {/* Clusters Slider */}
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "4px" }}>
              <span style={{ color: "var(--text-muted)" }}>Active Domains (k):</span>
              <span style={{ fontWeight: 600 }}>{numClusters}</span>
            </div>
            <input
              type="range"
              min="2"
              max="4"
              step="1"
              value={numClusters}
              onChange={(e) => setNumClusters(parseInt(e.target.value))}
            />
          </div>

          {/* Metric Selector */}
          <div>
            <div style={{ color: "var(--text-muted)", marginBottom: "6px" }}>Distance Metric:</div>
            <div style={{ display: "flex", gap: "6px" }}>
              {(["euclidean", "cosine"] as const).map((m) => (
                <button
                  key={m}
                  onClick={() => setMetric(m)}
                  style={{
                    flex: 1,
                    padding: "4px 8px",
                    border: "1px solid var(--border-rule)",
                    background: metric === m ? "var(--text-ink)" : "#FFFFFF",
                    color: metric === m ? "#F4F1EA" : "var(--text-ink)",
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.7rem",
                    cursor: "pointer",
                    textTransform: "capitalize",
                  }}
                >
                  {m}
                </button>
              ))}
            </div>
          </div>

          {/* Action buttons */}
          <div style={{ display: "flex", gap: "6px", paddingTop: "8px", borderTop: "1px solid var(--border-rule)" }}>
            <button
              onClick={() => setIsRunning(!isRunning)}
              style={{
                flex: 1,
                padding: "6px",
                border: "1px solid var(--border-rule)",
                background: isRunning ? "#FFFFFF" : "var(--accent-orange)",
                color: isRunning ? "var(--text-ink)" : "#FFFFFF",
                fontFamily: "var(--font-mono)",
                fontSize: "0.72rem",
                cursor: "pointer",
              }}
            >
              {isRunning ? "Pause Drift" : "Resume Drift"}
            </button>
            <button
              onClick={() => setSeed((s) => s + 1)}
              style={{
                flex: 1,
                padding: "6px",
                border: "1px solid var(--border-rule)",
                background: "#FFFFFF",
                color: "var(--text-ink)",
                fontFamily: "var(--font-mono)",
                fontSize: "0.72rem",
                cursor: "pointer",
              }}
            >
              Re-seed
            </button>
          </div>

          {/* Legend */}
          <div style={{ borderTop: "1px solid var(--border-rule)", paddingTop: "10px", marginTop: "4px" }}>
            <div style={{ fontSize: "0.68rem", color: "var(--text-muted)", marginBottom: "6px", textTransform: "uppercase" }}>
              Cluster Legend
            </div>
            {CLUSTERS.slice(0, numClusters).map((c, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: "6px", marginBottom: "4px", fontSize: "0.7rem" }}>
                <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: c.color, display: "inline-block" }} />
                <span style={{ color: "var(--text-ink)", textOverflow: "ellipsis", overflow: "hidden", whiteSpace: "nowrap" }}>
                  {c.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .canvas-layout-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}
