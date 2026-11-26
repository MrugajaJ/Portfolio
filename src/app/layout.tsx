import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mrugaja Joshi | AI Systems & Infrastructure Notebook",
  description:
    "Interactive research notebook and portfolio of Mrugaja Joshi. Systems architecture, Indic speech models, Kubernetes control planes, and anomaly detection.",
  keywords: [
    "Mrugaja Joshi",
    "AI Systems",
    "Research Notebook",
    "PICT",
    "Machine Learning",
    "Kubernetes",
    "Speech-to-Speech",
    "vLLM",
    "LocalMesh",
    "Vyom-TTS",
  ],
  authors: [{ name: "Mrugaja Joshi" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <div className="paper-overlay" />
        {children}
      </body>
    </html>
  );
}
