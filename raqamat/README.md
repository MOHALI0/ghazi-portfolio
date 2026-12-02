# Raqamat — Project Assets, Diagrams & Data Convention

This `raqamat/` directory (alongside static web assets in `public/raqamat/`) houses all project references, media, architecture diagrams, and structured case-study metadata for **Ghazi Amer Al Sedran's** portfolio.

## Folder Structure

- `raqamat/Smart_Financial_Identity_Hackathon_2026.pptx` — Original Amad Hackathon 2026 presentation deck by Team Raqmat.
- `raqamat/portfolio-data.json` — Easy-to-edit JSON source for Smart Financial Identity metadata, team roster, pipeline stages, roadmap, and Cisco Packet Tracer / network lab entries.
- `public/raqamat/` — Publicly served media & diagrams referenced at `/raqamat/...`:
  - `amad-hero-banner.png`, `amad-logo.png`, `tuwaiq-logo-white.png`, `alinma-logo-white.png`
  - `demo-walkthrough.mp4` — Prototype walkthrough recording from the hackathon deck
  - `screen-01-main-dashboard.png` ... `screen-07-roadmap.png` — Extracted high-resolution UI frames
  - `raqamat-architecture-diagram.svg` — Open Banking & AI consent pipeline diagram
  - `lab-campus-vlan-topology.svg`, `lab-ospf-nat-perimeter.svg`, `lab-cloud-zero-trust.svg` — Network architecture & Cisco Packet Tracer topology diagrams

## How to Swap or Add New Projects

1. Place new `.pkt` documentation, topology PNG/SVG exports, or project screenshots inside `public/raqamat/` (e.g., `public/raqamat/my-new-lab.png`).
2. Add or update an entry in `raqamat/portfolio-data.json` under `networkLabs` or `featuredProject`.
3. Rebuild or refresh the dev server (`npm run dev`).
