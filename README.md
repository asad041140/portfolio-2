# Muhammad Asad — Scholarship Portfolio

Personal and academic portfolio website for **Muhammad Asad**, an Intermediate in Computer Science (ICS) student in Faisalabad, Punjab, Pakistan, preparing for undergraduate Computer Science / IT scholarship applications.

Live website: [https://muhammadasadportfolio.vercel.app/](https://muhammadasadportfolio.vercel.app/)

---

## Overview

This portfolio presents verified academic records, current learning progress, foundational skills, course certificates, and software projects with transparent status labels and honest contribution context.

The site includes:
- **Home & About:** Academic profile, learning focus in Python and web development, and undergraduate Computer Science goals.
- **Education & Languages:** Matriculation and ICS Part 1/Part 2 status at Government Islamia Graduate College, Faisalabad, along with Urdu (Native) and English (Basic) language proficiency.
- **Skills:** Categorized into Programming (`Python — Beginner / Currently Learning`), Office Tools (`Microsoft Excel`, `Microsoft Word`), and Development Experience (`AI-assisted web development`, `Code editing and customization`).
- **Certificates:** Interactive in-page image previews for verified training certificates.
- **Projects:** Completed and in-progress projects with explicit status tracking.
- **Contact:** Direct email (`amuhammadasad041@gmail.com`) and clipboard copy action.

---

## Technologies Used

Verified technologies used in this repository:
- **Next.js 16** (App Router)
- **React 19**
- **TypeScript**
- **Tailwind CSS v4**
- **ESLint** (`eslint-config-next`)

*(Note: `framer-motion` remains listed in `package.json` from the initial version of the repository, while current hero entrance animations use SSR-safe CSS keyframes with `prefers-reduced-motion` support.)*

---

## Projects & Statuses

| Project | Status | Notes |
| --- | --- | --- |
| **Personal Portfolio Website** | Completed | First published personal web project ([Live Site](https://muhammadasadportfolio.vercel.app/) · [GitHub](https://github.com/asad041140/portfolio-2)). Built with substantial AI assistance and personal code review, editing, and content verification. |
| **Birthday Surprise Maker** | In Progress | Web application project focused on creating and customizing birthday surprise pages. Currently in development inside a Google AI Studio workspace; not yet completed, publicly deployed, or published on GitHub. |
| **Zoya AI Assistant** | In Progress | Android AI assistant project exploring mobile application development and AI-assisted features. Currently in development inside a Google AI Studio workspace; not yet completed, publicly deployed, or published on GitHub. |

---

## Certificates Overview

The Certificates section displays verified training credentials and provides an accessible in-page image preview modal (**View Certificate**) for each credential:
- **Microsoft Office Certificate (Certificate of Merit)** — Corvit Systems (`11-Aug-2025 to 11-Oct-2025`)
- **Artificial Intelligence Using Python — Training Certificate** — DigiSkills.pk (`DSTP3.0-Batch-03 Apr 2026 – Jul 2026`, Issued `20/07/2026`, Certificate ID: `FVETMAWMK`)

Course certificates are explicitly distinguished from ongoing beginner-level practical programming proficiency.

---

## AI-Assisted Development Disclosure

This portfolio is Muhammad Asad's first published web development project and was built with **substantial AI assistance**. Personal contributions include reviewing, editing, and customizing generated code, verifying all personal and academic details, removing inaccurate template content, and structuring the portfolio sections honestly.

---

## Local Development Setup

Install dependencies and start the local development server:

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Build & Verification Commands

Run linting, TypeScript type checking, and the production build:

```bash
npm run lint
npx tsc --noEmit
npm run build
```
