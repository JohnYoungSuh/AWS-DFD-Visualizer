# The DART Governance Framework

The **DART Framework** (**D**eclare, **A**uthorize, **R**eview, **T**rack) defines the operational lifecycle for network relationships and Ports, Protocols, and Services Management (PPSM) within `AWS-DFD-Visualizer`. It aligns cloud data flows with **DoD Impact Level 5 (IL5)**, **DISA CC SRG**, **NIST 800-53 Rev. 5**, and **NIST 800-207 Zero-Trust Architecture (ZTA)** requirements.

```
    ┌──────────────┐         ┌───────────────┐
    │  D - DECLARE │ ──────> │ A - AUTHORIZE │
    └──────────────┘         └───────────────┘
     Identify & Map           Formal Sign-Off
     (status="planned")       (status="OK")
           ▲                         │
           │                         ▼
    ┌──────────────┐         ┌───────────────┐
    │  T - TRACK   │ <────── │  R - REVIEW   │
    └──────────────┘         └───────────────┘
     Telemetry Drift          Periodic Layout
     (status="violation")     Evaluation
```

---

## 1. Core Lifecycle Pillars

### D — Declare
> **Identify, map, and document ports, protocols, and services.**

* **Responsibility**: Workload engineers, cloud architects, and IaC authors.
* **Artifacts**: Terraform HCL, CloudFormation templates, Helm values, and service dependency manifests.
* **Actions**:
  - Map communication endpoints by IP, ARN, and service role.
  - Document required transport protocols, ports, and cipher suites (e.g., App to RDS MySQL on TCP `3306`).
  - Declare network containment boundaries (VPC, Subnet, Security Groups).
* **Splunk Visualizer State**: `status="planned"` (renders as an amber capsule with dashed edges).
* **Boundary**: Declaration registers engineering intent. It does not authorize live network traffic.

### A — Authorize
> **Gain formal sign-off and approval for required traffic profiles.**

* **Responsibility**: Authorizing Official (AO), ISSM, or policy evaluation services (GPIS).
* **Artifacts**: DoD PPSM Category Assurance List (CAL), Component Local Services Assessment (CSLA), customer-owned authorization lookup (`<your_ppsm_registry>`), inherited enclave services lookup (`<your_inherited_services_lookup>`), or GPIS join table (`reconciliation-rows.csv`).
* **Actions**:
  - Match declared flows against organizational **PPSM** baselines (DoDI 8551.01), the DoD **CAL** (authoritative assessed port/protocol catalog), and **CSLA** (for services scoped strictly inside local AO enclave boundaries).
  - Recognize **Inherited Services** (e.g., **ACAS / Tenable** vulnerability scanners authorized at the enclave/CCP level without per-workload PPSM entries) so they render cleanly or filter out as authorized noise, while highlighting unexpected probes (e.g., unauthorized Comply-to-Connect / C2C scans on the same ports) as `violation` or `NonCompliant` with exact flow counts for A&A review.
  - Verify cryptographic controls (banning unencrypted plain-text protocols).
  - Add approved routes into the active authorization baseline.
* **Splunk Visualizer State**: `status="OK"` (renders as a solid green capsule, solid link, and green security group compliance ring).
* **Boundary**: `status="OK"` is strictly reserved for flows with an authoritative authorization record. The visualizer does not ship a default allow list; the authorization catalog remains customer-owned.

### R — Review
> **Periodically inspect and evaluate the active network footprint.**

* **Responsibility**: Security Architects, SOC analysts, and compliance auditors.
* **Artifacts**: Splunk visualizer canvas, Zero-Trust Blueprint layouts, and Draw.io XML exports.
* **Actions**:
  - Audit network plane segregation across Identity, Control/Policy, and Data planes.
  - Inspect nested VPC/Subnet boundary containers for exposed routes.
  - Review concentric Security Group rings to detect open ingress (e.g., direct public SSH/22 access).
  - Export point-in-time topologies to standard Draw.io XML for RMF assessment packages.
* **Splunk Visualizer State**: `layoutMode="zero-trust"` (physics-free deterministic swimlanes) and dynamic token drilldowns.

### T — Track
> **Continuously monitor, log, and maintain accountability for any changes.**

* **Responsibility**: Splunk Search Head, Continuous Monitoring engines, and SOC pipelines.
* **Artifacts**: CloudWatch VPC Flow Logs, AWS Config configuration history, GuardDuty findings, and Splunk audit events.
* **Actions**:
  - Reconcile live traffic packets against the authorized PPSM baseline in real time.
  - **Drift Detection (Unauthorized Traffic)**: Mark unapproved active flows as `status="violation"` (renders as pulsing red dashed paths).
  - **Configuration Drift**: Detect out-of-band security group mutations that bypass IaC pipelines.
  - **Orphan Rule Pruning**: Identify authorized rules that show zero traffic volume over 90 days, flagging them for decommission.
  - Log all export events via `Splunk.util.trackEvent()` to satisfy STIG AU-12 audit requirements.

---

## 2. Technical Data Contract

The visualizer consumes normalized rows matching the DART state lifecycle:

| DART Phase | Source Telemetry | Splunk Field Value | Visual Representation | NIST 800-53 Control |
|---|---|:---:|---|---|
| **Declare** | IaC Manifests / PRs | `status="planned"` | Amber Capsule / Amber Dashed Edge | **CM-2 / CM-3** |
| **Authorize** | PPSM Lookup / GPIS Table | `status="OK"` | Solid Green Capsule / Green Edge | **AC-4** |
| **Review** | Canvas / Blueprint View | `layoutMode="zero-trust"` | Deterministic 3-Plane Swimlanes | **CA-2 / CA-7** |
| **Track** | VPC Flow Logs / Config | `status="violation"` | Pulsing Red Capsule / Red Dashed Edge | **AU-12 / SI-4** |

---

## 3. RMF Noise Reduction: CAL, CSLA, PPSM & Inherited Controls

To avoid alert fatigue and search-head exhaustion during Assessment & Authorization (A&A) reviews, raw VPC Flow Logs (which generate millions of events per hour with ephemeral return ports and short raw retention) must be **pre-summarized via a scheduled search into a Splunk Summary Index** (`collect` on `(program, src_ip, dest_ip, protocol, dest_port, vpc_id)` with `flow_count` and `total_bytes`). Here, **Program** identifies the autonomous organization, component service (e.g., Navy, Marine Corps, Army, Space Force, or Air Force under the DoD), or enterprise department (e.g., IT, Security, or HR) managing its own IT infrastructure and compliance boundary. Retaining this lightweight 90–365+ day baseline scoped by `program` (enriched via `ip_host_inventory_lookup`) prevents cross-department baseline bleed and allows each Program to correlate stable system behavior against four customer-owned authorization sources without hitting search timeouts or the visualizer's 5,000-row circuit breaker (see **User Guide §1.4 & §1.5** for Stage 1 Summary Producer, Stage 2 Dashboard Audit, and host enrichment recipes):

1. **PPSM (Ports, Protocols, and Services Management)**: Formally approved boundary-crossing flows (`status="OK"`).
2. **CAL (Category Assurance List)**: Pre-assessed DoD catalog of ports/protocols and boundary protections; unassessed or restricted ports are flagged `status="NonCompliant"` / `status="violation"`.
3. **CSLA (Component Local Services Assessment)**: Locally contained services operating strictly within the local AO boundary (`status="OK"`, `boundaries="CSLA-Local"`).
4. **Inherited Services (e.g., ACAS / Tenable)**: Enclave-level security infrastructure permitted without individual workload PPSM entries (`status="OK"`, `boundaries="Inherited:ACAS"`). If an unauthorized device (such as an unapproved Comply-to-Connect / C2C sweep) exhibits the same port behavior without an inherited/CSLA/PPSM record, the canvas isolates that edge in red/amber with its exact `flow_count` so A&A reviewers can investigate why the traffic is permitted.

### Orch-Orchestrated AI A&A Queue, Top-Traffic Review & Enclave Scanner Containment

Per the **October 17, 2026 Standing Adoption Boundary**, no AI/chat agent runs inside the `AWS-DFD-Visualizer` React/D3 canvas, and **GPIS** remains strictly an **agent action allow/deny PDP** (not a flow auditor). Instead, an external workflow orchestrator (**`Orch`**) coordinates the **AI A&A Review Bot** and a durable **`Inspect → Document → Escalate`** human queue:

1. **Enclave-Boundary Scoped Security Scanners**: `<your_inherited_services_lookup>` binds authorized scanners (e.g., ACAS / Tenable) strictly to their designated `program` and `vpc_id` enclave boundary. Scans staying inside that enclave match `status="OK"` (silencing benign scan noise); scans crossing into another `program` or unauthorized `vpc_id` fail containment and escalate as `status="violation"` (`Cross-Enclave-Scanner`).
2. **Dual Top-Traffic Audit Queues (Companion → Orch)**:
   - **Queue A — Highest-Flow Non-PPSM / Non-CAL Ports**: Ranks unregistered flows (`isnull(ppsm_id) AND isnull(csla_id) AND isnull(inherited_service)`) by descending `flow_count` and `total_bytes`.
   - **Queue B — Highest-Flow Approved PPSM Sanity Review**: Ranks `isnotnull(ppsm_id)` traffic by descending `flow_count` and `total_bytes` so the AI A&A bot audits whether high-volume *registered* PPSM ports still obey least privilege (e.g., flagging anomalous byte spikes, unapproved cross-`program` egress, or weak `CAL` ciphers).
3. **`Orch` Human Review, Documentation & Escalation Queue (`aa_finding_review_queue`)**: Every AI A&A bot finding enters a durable queue (`NEW_AI_FINDING` → `UNDER_INSPECTION` → `DOCUMENTED_FP` / `ESCALATED_TO_AO` → `RESOLVED_AUTHORIZED`), generating targeted **Inspection SPL** explaining *why* each True Positive requires visual AO review in CloudFlow (`boundaries`, `statusPalette`, `link_drilldown`), feeding confirmed false positives (`DOCUMENTED_FP`) back into customer suppression lookups, and auto-escalating SLA/volume breaches across `ISSO → ISSM → AO/SOC`. **Purple Team** periodically emulates unauthorized scans and egress anomalies to validate the full detection-to-escalation pipeline (`see User Guide §1.4`).

---

## 4. Compliance Mappings

* **DoDI 8551.01 (PPSM Enforcement)**: Operationalizes the mandatory documentation, accreditation, and monitoring of all enclave communication paths.
* **NIST 800-53 Rev. 5**:
  - `AC-4`: Restricts information flows strictly to authorized paths.
  - `CM-2 / CM-3`: Tracks configurations from declaration through authorization.
  - `CA-7`: Reconciles live telemetry against baseline authorizations continuously.
  - `AU-12`: Audits export actions and security boundary reviews.
* **NIST 800-207 (Zero Trust)**: Implements continuous verification where traffic is unapproved until explicitly authorized.
