"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function HorizontalScrollWrapper({ children }: { children: React.ReactNode }) {
  const targetRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: targetRef,
  });

  // Convert vertical scroll to horizontal scroll
  // We have 5 sections, so we move up to -80% if each section is 100vw,
  // making the total width 500vw.
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-80%"]);

  return (
    <div ref={targetRef} className="relative h-[500vh] bg-midnight">
      <div className="sticky top-0 h-screen overflow-hidden">
        <motion.div style={{ x }} className="flex w-[500vw] h-full">
          {children}
        </motion.div>
      </div>
    </div>
  );
}
