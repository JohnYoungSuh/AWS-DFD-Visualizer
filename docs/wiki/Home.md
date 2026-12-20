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

## Architecture: Companion + Orch + GPIS + Visualizer

```
┌───────────────────────────┐      ┌─────────────────────────────────────┐      ┌───────────────────────────┐
│  AWS-DFD-Companion        │      │  Orch (Workflow & Queue Service)    │      │ CloudFlow /               │
│  (Splunk Summary ETL)     │ ───▶ │  • Runs AI A&A Bot (FP filter/SPL)  │ ───▶ │ AWS-DFD-Visualizer        │
│  • Summarizes VPC Flows   │      │  • Inspect→Document→Escalate Queue  │      │ (React 18 + D3 v7 Canvas) │
│  • Ranks Non-PPSM & PPSM  │      │  • Feeds FP rules & AO escalations  │      │ • Renders True Positives  │
│  • Enclave Scanner Scope  │      └──────────────────┬──────────────────┘      │   & Queue States visually │
└───────────────────────────┘                         │ (Allow/Deny Agent)        └───────────────────────────┘
                                                      ▼
                                         ┌─────────────────────────┐
                                         │ GPIS (Policy PDP Only)  │  ◀── Tested by Purple Team
                                         └─────────────────────────┘
```

> **Contract**: Companion produces summarized baseline & exception tables; **Orch** runs the external AI A&A review bot, asks **GPIS** (agent action Allow/Deny PDP only — never a flow auditor) for tool execution approval, manages the human **`Inspect → Document → Escalate`** queue (`aa_finding_review_queue`), and emits targeted inspection SPL; **CloudFlow / AWS-DFD-Visualizer** (React 18 + D3 v7) deterministically renders True Positives and queue state visually for human AO sign-off (zero embedded AI/chat agents in the canvas per the October 17, 2026 Adoption Boundary). **Purple Team** validates end-to-end detection via controlled Red/Blue exercises.
