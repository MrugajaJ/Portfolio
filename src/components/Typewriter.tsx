"use client";
import { useEffect, useRef, useState } from "react";

interface TypewriterProps {
  lines: string[];
  speed?: number;
  pauseBetween?: number;
  className?: string;
  style?: React.CSSProperties;
}

export default function Typewriter({
  lines,
  speed = 55,
  pauseBetween = 1500,
  className = "",
  style = {},
}: TypewriterProps) {
  const [displayed, setDisplayed] = useState("");
  const [lineIndex, setLineIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => {
    if (lines.length === 0) return;
    const currentLine = lines[lineIndex];

    if (!deleting && charIndex < currentLine.length) {
      timeoutRef.current = setTimeout(() => {
        setDisplayed(currentLine.slice(0, charIndex + 1));
        setCharIndex((c) => c + 1);
      }, speed);
    } else if (!deleting && charIndex === currentLine.length) {
      timeoutRef.current = setTimeout(() => setDeleting(true), pauseBetween);
    } else if (deleting && charIndex > 0) {
      timeoutRef.current = setTimeout(() => {
        setDisplayed(currentLine.slice(0, charIndex - 1));
        setCharIndex((c) => c - 1);
      }, speed / 2);
    } else if (deleting && charIndex === 0) {
      setDeleting(false);
      setLineIndex((i) => (i + 1) % lines.length);
    }

    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [charIndex, deleting, lineIndex, lines, pauseBetween, speed]);

  return (
    <span className={className} style={style}>
      {displayed}
      <span
        style={{
          display: "inline-block",
          width: "2px",
          height: "1.1em",
          background: "var(--cyan)",
          marginLeft: "2px",
          verticalAlign: "text-bottom",
          animation: "blink 1s step-end infinite",
        }}
      />
    </span>
  );
}
