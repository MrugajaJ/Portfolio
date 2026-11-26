# Research Notebook & Portfolio

> An interactive Distill.pub-style scientific research notebook and systems engineering portfolio.

[![Next.js](https://img.shields.io/badge/Next.js-16-black?style=flat-square&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-blue?style=flat-square&logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)
[![TailwindCSS](https://img.shields.io/badge/Tailwind-4-38B2AC?style=flat-square&logo=tailwind-css)](https://tailwindcss.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square)](https://opensource.org/licenses/MIT)

---

## Overview

This repository houses the source code for my interactive portfolio, designed in the aesthetic tradition of an academic **Distill.pub article** and physical scientific lab notebook. 

Departing from generic dark-mode SaaS templates and glowing neon grids, this site adopts an archival off-white paper canvas (`#F4F1EA`), crisp `1px` technical rules, editorial typography (Newsreader paired with JetBrains Mono), and a classic **Tufte-style margin grid** for inline citations, specs, and footnotes.

---

## Document Architecture

The notebook is organized into standard peer-reviewed research sections:

- **§ 1. Professional Appointments & Technical Index**: Summary of industry roles at ATX Labs, Terrasun Technologies, and PICT, paired with a categorized competencies index.
- **§ 2. Selected Works as Cited Case Studies**: Architectural breakdowns and implementation details for core systems projects with margin specs and repository artifacts.
- **§ 3. Lab Notes & Failed Experiments**: Engineering transparency section featuring an interactive SVG training loss curve (highlighting divergence due to un-warmed learning rates vs converged runs), raw architectural post-mortems, and active tinkering notes.
- **§ 4. Empirical Research**: Systematic laboratory investigations from PICT Research Lab, including zero-shot network intrusion detection across 140,000+ data profiles (97.31% F1-score) and federated intrusion detection.
- **§ 5. Interactive Instrument (Latent Space & Embedding Topology Explorer)**: Client-side HTML5 Canvas visualizer modeling synthetic high-dimensional cluster projections with real-time physical sliders for variance, out-of-distribution noise, and distance metrics.
- **References & Correspondence**: Formal bibliography, copyable BibTeX citation block, and direct author contact channels.

---

## Featured Systems & Artifacts

| Project / Artifact | Domain | Key Technologies | Links |
| :--- | :--- | :--- | :--- |
| **Vyom-TTS (Hindi & Marathi 3B)** | Neural Speech Synthesis | PyTorch, vLLM, Transformer TTS | [Hugging Face Hindi](https://huggingface.co/atx-labs/Vyom-TTS-Hindi-3B) / [Marathi](https://huggingface.co/atx-labs/Vyom-TTS-Marathi-3B) |
| **LocalMesh** | Distributed Cloud Proxy | Java, Spring Boot, Kubernetes CRDs, gRPC | [GitHub](https://github.com/MrugajaJ/LocalMesh) |
| **FairScan (Verdana)** | AI Safety & Bias Mitigation | Python, Celery, Redis, Scikit-Learn | [GitHub](https://github.com/MrugajaJ/Verdana) |
| **Centroid** | Geographic Optimization | FastAPI, React, Mapbox, Transit API | [GitHub](https://github.com/MrugajaJ/Centroid) |
| **Explainable RAG (CORAG)** | Non-LLM Cross-Encoder Reranker | Qdrant, SHAP, Gemma 4, Transformers | Research Log |
| **Aspira** | Conversational Guidance | FastAPI, MongoDB, State Graphs | [GitHub](https://github.com/MrugajaJ/Aspira) (Govt of India Copyright) |

---

## Getting Started

### Prerequisites

Ensure you have [Node.js](https://nodejs.org/) (v18.18+ or v20+) installed on your machine.

### Installation & Development

```bash
# Clone the repository
git clone https://github.com/MrugajaJ/Portfolio.git
cd Portfolio/portfolio-app

# Install dependencies
npm install

# Start the local development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

### Production Build

To test the production build locally:

```bash
# Build optimized static and server pages
npm run build

# Start the production server
npm run start
```

---

## Design System Specifications

- **Color Palette**:
  - Paper Background: `#F4F1EA`
  - Paper Wash: `#EBE6DC`
  - Charcoal Ink: `#1A1918`
  - Muted Slate: `#5C5852`
  - Technical Accent: International Orange (`#FF4F00`)
  - Secondary Accent: Cobalt Blue (`#0047AB`)
  - Crisp Rules: `1px solid #D6D1C4`
- **Typography**:
  - Serif (Prose & Headings): `Newsreader` (Google Fonts)
  - Monospace (Metadata & Code): `JetBrains Mono` (Google Fonts)
- **Zero Heavy UI Libraries**: Built using clean semantic HTML5, CSS Grid, and client-side Canvas routines with zero bulky component frameworks.

---

## Correspondence & Contact

- **Author**: Mrugaja Joshi
- **Institution**: Pune Institute of Computer Technology (PICT), Pune, India
- **Industry Role**: AI Infrastructure Intern at ATX Labs
- **Email**: [joshimrugaja.1184@gmail.com](mailto:joshimrugaja.1184@gmail.com)
- **LinkedIn**: [linkedin.com/in/mrugaja-joshi-975468288](https://www.linkedin.com/in/mrugaja-joshi-975468288/)
- **GitHub**: [@MrugajaJ](https://github.com/MrugajaJ)
- **Hugging Face**: [@atx-labs](https://huggingface.co/atx-labs)
- **LeetCode**: [leetcode.com/u/Mrugaja_Joshi](https://leetcode.com/u/Mrugaja_Joshi/)

---

## License

This project is licensed under the [MIT License](LICENSE).
