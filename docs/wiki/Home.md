# AWS-DFD-Visualizer Engineering & Architecture Wiki

Technical reference and design documentation for the `AWS-DFD-Visualizer` Splunk app.

---

## Documentation Index

### 1. [The DART Framework](DART-Governance-Framework)
* **D — Declare**: Map and document ports, protocols, and services (PPSM) in IaC (`status="planned"`).
* **A — Authorize**: Gain formal accreditation against DoD PPSM / GPIS baselines (`status="OK"`).
* **R — Review**: Inspect live network topology using NIST 800-207 Zero-Trust swimlanes (`layoutMode="zero-trust"`).
* **T — Track**: Reconcile live flow telemetry (VPC Flow Logs, AWS Config) to detect drift and violations (`status="violation"`).

### 2. [Deterministic Layout vs. Machine Learning](Deterministic-Grouping-vs-Machine-Learning)
* **Why ML clustering fails in compliance audits**: Non-deterministic coordinates, black-box grouping, UI thread DoS risk, and violation masking.
* **The deterministic alternative**: $O(N)$ parent-child hierarchy extraction, 3-plane ZTA constraints, AABB rectangular collision math (`rectCollide`), and logarithmic edge bundling.

### 3. [Lessons Learned & Architecture Roadmap](Lessons-Learned-and-Roadmap)
* **Institutional memory (LL-001 – LL-015)**: React/D3 boundaries, ARN escaping, CodeQL emoji regex fixes, fail-closed DoD IL5 cryptography, zero-linger pre-release dependency gates, and modular sub-second test architecture.
* **Standing Adoption Boundary & Roadmap**: v2.8.9 Security Hardening & Architecture Quality Release, followed by v2.9.0 brand transition and gated epics (TKU vendor expansion, Metanodes, Terraform HCL export).

---

## Architecture: Companion + External AI A&A Bot (GPIS) + Visualizer

```
┌────────────────────────────────┐      ┌────────────────────────────────────┐      ┌────────────────────────────────┐
│    AWS-DFD-Companion (v1.1.6)  │      │   External AI A&A Bot / GPIS       │      │  CloudFlow / AWS-DFD-Visualizer│
│       Data & ETL Engine        │ ───▶ │   (Governance & Policy Repo)       │ ───▶ │      Presentation Canvas       │
│  • Summarizes VPC Flow Logs    │      │  • Filters FPs (Enclave Scanners)  │      │  • Deterministic React/D3 Map  │
│  • Ranks Non-PPSM & Top PPSM   │      │  • Reviews High-Flow PPSM vs CAL   │      │  • Renders True Positives Only │
│    ports by flow_count         │      │  • Emits targeted Inspection SPL   │      │  • Visual Human A&A Sign-Off   │
└────────────────────────────────┘      └────────────────────────────────────┘      └────────────────────────────────┘
```

> **Contract**: Companion produces the summarized baseline tables; the external AI A&A / GPIS bot triages false positives and writes targeted inspection SPL explaining *why* a finding needs human review; the Visualizer deterministically renders those True Positives for human Authorizing Official (AO) inspection (zero embedded AI/chat agents in the canvas per the October 17, 2026 Adoption Boundary).
