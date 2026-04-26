import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mrugaja Joshi | AI/ML Engineer & SDE",
  description:
    "Portfolio of Mrugaja Joshi — AI/ML researcher, software engineer, and hackathon builder from Pune. Specializing in deep learning, distributed systems, and full-stack engineering.",
  keywords: [
    "Mrugaja Joshi",
    "AI ML Engineer",
    "Software Developer",
    "PICT",
    "Machine Learning",
    "Deep Learning",
    "Portfolio",
  ],
  authors: [{ name: "Mrugaja Joshi" }],
  openGraph: {
    title: "Mrugaja Joshi | AI/ML Engineer & SDE",
    description:
      "AI/ML researcher and SDE building intelligent systems — from cyber-attack detection to wellness AI to agro-traceability.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
