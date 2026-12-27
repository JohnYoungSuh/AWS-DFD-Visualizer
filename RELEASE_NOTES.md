# Release Notes: AWS-DFD-Visualizer v2.8.9

**Release Date:** December 27, 2026  
**Framework:** Splunk Unified Dashboard Framework (Dashboard Studio) & Classic SimpleXML  
**Target Environment:** DoD Impact Level 5 (IL5) / NIST 800-53 / Zero-Trust Architecture  
**License:** MIT (Copyright (c) 2026 suhlabs)

---

## Overview

Version 2.8.9 is a comprehensive security patching, supply-chain hardening, and internal architecture quality release building directly on v2.8.8 (while strictly preserving external Splunk contracts under the Standing Adoption Boundary):
- **Dependabot Drainage & Full Vulnerability Remediation (LL-013)**: Resolved all 26 Dependabot pull requests across November and December 2026, updated `d3` (`7.9.2`), `@babel/*` (`7.29.20`), `webpack` (`5.114.0`), `cypress` (`15.21.2`), and pinned CI actions (`trufflehog` `3.100.2`, `codeql-action` `4.39.7`, `sbom-action` `0.24.4`, `setup-node` `7.2.0`, `appinspect-cli-action` `2.18.1`) to immutable 40-character commit SHAs. Remediated all dev and runtime advisories (`cross-spawn`, `terser`, `http-proxy-middleware`, `websocket-driver`, `ws`, `semver`) to achieve **0 vulnerabilities** across both `npm audit --omit=dev` and full `npm audit`.
- **Phantom Dependency Elimination & Supply-Chain Hardening**: Purged unused legacy dependencies (`@splunk/react-ui`, `@splunk/themes`, `@splunk/webpack-configs`, `webpack-dev-server`), removing 364 redundant packages from `node_modules` and `package-lock.json`. Applied exact semver pinning and provenance metadata in `package.json`.
- **Modular Architecture Decomposition & Boundary Isolation (LL-014 / LL-015)**: Deconstructed the monolithic visualizer component into domain-isolated `parsers/`, `hooks/`, `subcomponents/`, and `constants.js` with formal TypeScript typing (`src/types/visualizer.d.ts`). Isolated network `boundary` tags exclusively to edge metadata so 3-plane Zero-Trust coordinates remain deterministic.
- **Defensive Blast-Radius Error Boundary & Status Support**: Added `<VisualizerErrorBoundary>` with an in-canvas diagnostic HUD ("Retry Render" and "Copy Diagnostic JSON") and `NonCompliant` / `non-compliant` status highlighting.
- **Sub-Second Native Unit Testing & CodeQL Quality**: Added 26 headless Node.js 22 native unit tests (`npm test`, ~85ms), resolved CodeQL unused-import alert #26 (`NodeCard.jsx`), calibrated the single-AMD Webpack budget ceiling (`550 KiB`), and synchronized CI packaging to `v2.8.9`.
- **Edge Label & Badge Anti-Overlap De-Confliction (LL-016)**: Eliminated capsule/pill layering and node-card occlusion when multiple ports, flow counts, or VPC/boundary badges share an edge corridor. Implemented `resolveLinkLabelLayouts` AABB staggering with subtle leader lines, true circular-arc midpoints for curved Force-layout edges, proper SVG z-order (`<g className="link-labels">` rendered after `<g className="nodes">`), and direct-child CSS scoping so count (`#4A90D9`) and boundary (`#6366F1`) badges retain contrast and stack cleanly on hover.
- **DoD OPSEC & CUI Audit Hygiene**: Replaced non-production mock IPs (`45.33.32.1` → RFC 5737 `198.51.100.25`), generalized local developer container naming (`splunk-dev`), clarified Splunk MLTK references, and documented all false-positive triages in `SECURITY.md`.
- **RMF Summary-Index Baseline & IP-to-Host Inventory Lookup Documentation**: Updated User Guide §1.4 and §1.5 with two-stage VPC Flow Log summary-index baseline guidance for CAL, CSLA, PPSM, and inherited enclave services (e.g., ACAS/Tenable) scoped by `program` (autonomous department/org/component), plus added `ip_host_inventory_lookup` (`lookups/ip_host_inventory.csv`, case-insensitive) resolving IPs and shortname/FQDN hosts to `program`, `server_group`, and `vpc_id`.
- **Expanded Multi-Cloud GCP Stencil Catalog (v3.0.x Backlog Enrolled)**: Expanded Google Cloud Platform SVG stencils under `appserver/static/icons/gcp/` from 13 to 43 icons across 10 service areas (`ai`, `analytics`, `compute`, `containers`, `database`, `identity`, `management`, `networking`, `security`, `storage`), regenerating `gcp.catalog.js` (56 tokens, 13 category keys) and adding shorthand `GCP_ALIASES` (e.g., `GKE`, `BIGQUERY`, `CLOUD_RUN`, `KMS`, `IAP`, `VERTEX_AI`, `SECRET_MANAGER`, `VPC_SC`).
- **TKU Core Enrichment Field Support (v3.5.x Backlog Enrolled)**: Added native visualizer ingest for `icon_key`, `zta_role`, and `product_name` columns across `splunkDataParser.js`, `constants.js`, `NodeCard.jsx`, and `visualizer.d.ts`, along with 6 vendor SVG badges under `appserver/static/icons/vendors/` (`oracle.svg`, `f5.svg`, `cisco.svg`, `cisco-ise.svg`, `hashicorp-vault.svg`, `palo-alto.svg`) and NIST 800-207 ZTA role plane resolution (`PAP_*`, `PDP_PEP`, `PEP_*`, `PIP_*`, `ICAM`).
- **CloudFlow Brand Repositioning (v2.9.0 Rebrand Consolidated)**: Updated user-facing labels to **CloudFlow Architecture Visualizer** (`default/app.conf`), **CloudFlow Architecture & Topology** (`default/visualizations.conf`), `splunk-app-manifest.json`, `HudOverlay.jsx`, `README.MD`, and `user_guide.xml`, while preserving `AWS-DFD-Visualizer` App ID and RequireJS asset paths for zero-downtime upgrades. *(Splunkbase listing metadata: `CloudFlow Architecture Visualizer (formerly AWS-DFD-Visualizer)`; tags: `azure, gcp, aws, multi-cloud, zero-trust, drawio, topology, architecture-diagram, rmf, ppsm`.)*
- **Canvas-Native Auto-Legend Overlay (`showLegend`)**: Added `<CanvasLegend />` and `buildLegendEntries` rendering a translucent SVG legend (active service icons and component counts) in the bottom-left canvas corner for self-contained SVG/PDF exports, plus a formatter panel toggle (`showLegend`).
- **Hybrid Multi-Cloud & Time-Machine / Blast-Radius Recipes (User Guide §1.6–§1.7)**: Documented copy-paste SPL recipes for on-premise Cisco/NAT ↔ AWS Transit Gateway stitching, cross-cloud Azure Entra ID → AWS EKS Zero-Trust flows, Splunk Time Picker RCA snapshots (`configurationItemCaptureTime`), and targeted compromised-host Blast Radius sub-graphs.

---

# Release Notes: AWS-DFD-Visualizer v2.8.8

**Release Date:** October 30, 2026  
**Framework:** Splunk Unified Dashboard Framework (Dashboard Studio) & Classic SimpleXML  
**Target Environment:** DoD Impact Level 5 (IL5) / NIST 800-53 / Zero-Trust Architecture  
**License:** MIT (Copyright (c) 2026 suhlabs)

---

## Overview

Version 2.8.8 delivers critical DoD Impact Level 5 (IL5) cryptographic hardening, full CI/CD pipeline supply chain enforcement, proactive Application Security Posture Management (ASPM), and 100% CodeQL SAST remediation:
- **Full CodeQL SAST & Code Scanning Remediation (LL-012)**: Remediated all 18 open CodeQL static analysis findings across JavaScript/TypeScript and Python, achieving 0 open alerts in GitHub Code Scanning. Fixed regex character class duplication on composite emoji variation selectors (`\uFE0F`), removed useless local variable assignments, and purged unused variables and legacy flags while preserving React/D3 state integrity.
- **DoD IL5 Cryptographic Hardening (LL-010)**: Eliminated insecure TLS flags (`SPLUNK_INSECURE_TLS`) and unvalidated certificate overrides (`ssl.CERT_NONE`) from all test harnesses and automation scripts (`test-drilldown.py`, `test-spl.py`), enforcing fail-closed TLS verification. Added native support for DoD PKI Root CA bundles (`SPLUNK_CA_BUNDLE`), Mutual TLS (mTLS) client certificates (`SPLUNK_CLIENT_CERT`, `SPLUNK_CLIENT_KEY`), and Bearer token authentication (`SPLUNK_TOKEN`). Release packages now generate companion SHA-256 and SHA-512 cryptographic checksum sidecars for NIST SI-7 supply chain verification.
- **CI/CD Supply Chain Hardening & Action Pinning (LL-010)**: Pinned all GitHub Actions across `splunk-ci.yml` and `codeql.yml` to immutable 40-character commit SHAs. Upgraded to GitHub CodeQL Action v4 for automated SAST scanning across JavaScript/TypeScript and Python with `security-and-quality` suites.
- **Dev Tooling & Supply Chain Remediation (ASPM)**: Remediated all transitive devDependencies via `npm audit fix`, resolving 5 GitHub Dependabot security advisories (`launch-editor`, `follow-redirects`, `fast-uri`, `body-parser`, `systeminformation`). Maintained 0 production runtime vulnerabilities (`npm audit --omit=dev`) and 0 dev vulnerabilities.
- **Repository Governance & Compliance Documentation**: Added automated weekly dependency scanning via `.github/dependabot.yml`, mandatory maintainer review gates via `.github/CODEOWNERS`, updated vulnerability disclosure contact to `security.report@suhlabs.com`, and formalized the DISA CC SRG IL5 / FedRAMP High Shared Responsibility Model in `SECURITY.md`.

---

# Release Notes: AWS-DFD-Visualizer v2.8.7

**Release Date:** October 13, 2026  
**Framework:** Splunk Unified Dashboard Framework (Dashboard Studio) & Classic SimpleXML  
**Target Environment:** DoD Impact Level 5 (IL5) / NIST 800-53 / Zero-Trust Architecture  
**License:** MIT (Copyright (c) 2026 suhlabs)

---

## Overview

Version 2.8.7 delivers visual asset parity, AppInspect cloud operations compliance, and formal open-source licensing:
- **Splunk 10.4.x Apps Menu Icons (`appIconAlt.png`)**: Added dedicated 36×36 and 72×72 `appIconAlt.png` and `appIconAlt_2x.png` assets to both `static/` and `appserver/static/` to resolve blank/missing icons in the Splunk Web top navigation Apps dropdown.
- **High-Contrast Visualization Tab Preview (`preview.png`)**: Restored the high-contrast vector icon preview in `appserver/static/visualizations/AWS-DFD-Visualizer/preview.png` and `src/main/webapp/visualizations/AWS-DFD-Visualizer/preview.png`, replacing the washed-out full-screen diagram screenshot that degraded legibility in the Splunk Visualization Picker.
- **User Guide Interactive Hierarchy Blueprint Restoration**: Restored the comprehensive Zero-Trust Hierarchy layout demonstration in `default/data/ui/views/user_guide.xml` featuring `Developer User` (`AWS::IAM::User`) in the Identity Plane with its companion live inspector table panel.
- **Splunk Cloud Operations AppInspect Compliance**: Enforced strict root `static/` directory hygiene by removing nested subdirectories, achieving a clean 0 errors, 0 failures AppInspect certification gate.
- **Official MIT Open-Source License**: Ingested the standard MIT `LICENSE` file (Copyright (c) 2026 suhlabs) and synchronized licensing metadata across `package.json`, `splunk-app-manifest.json`, and `README.MD`.

---

# Release Notes: AWS-DFD-Visualizer v2.8.6

**Release Date:** September 18, 2026  
**Framework:** Splunk Unified Dashboard Framework (Dashboard Studio) & Classic SimpleXML  
**Target Environment:** DoD Impact Level 5 (IL5) / NIST 800-53 / Zero-Trust Architecture  

---

## Overview

Version 2.8.6 is a comprehensive security hardening and vulnerability remediation release. It addresses all findings from third-party and internal DoD IL5 security evaluations:
- **Column-Driven Drilldown Protection**: Implemented a comprehensive high-risk SPL command denylist (`delete`, `sendemail`, `outputcsv`, `outputlookup`, `collect`, `mcollect`, `meventcollect`, `tscollect`, `outputtext`, `rest`, `runshellscript`, `script`, `dump`, `sendalert`, `map`, `run`, `crawl`, `dbxoutput`) and backtick macro execution blocking (`...`) on search-driven `node_drilldown` and `link_drilldown` fields across pipes and newlines, while preserving trusted dashboard SimpleXML templates and legitimate query pipelines (e.g. `| head 5`). Added an `allowColumnDrilldown` visualizer option.
- **Zero Secrets Policy Enforced**: Removed hardcoded lab credentials and Base64 tokens from all internal script harnesses (`test-drilldown.py`, `test-spl.py`), migrating to environment-driven authentication (`SPLUNK_USER`, `SPLUNK_PASSWORD`) with graceful offline handling and strict TLS verification defaults.
- **Path Traversal Hardening (CWE-22)**: Upgraded `sanitizeFallbackUrl` to decode URI components prior to validation, strictly rejecting directory traversal sequences (`..`), backslashes (`\`), and lingering percent characters.
- **Case-Insensitive Script Export Protection**: Hardened Draw.io XML and SVG exporters with case-insensitive `/<script/i` regex pattern scanning and DOM tree inspection, preventing bypasses using uppercase or mixed-case script tags.
- **CSV Live Feed Isolation & Fix**: Fixed CSV header/column mapping order in `handleApplyCsv` to eliminate index-shift bugs when drilldown columns appear mid-table, and neutralized `node_drilldown`/`link_drilldown` columns to prevent client-side trust bypasses. Added `enableCsvConsole` option.
- **Console Privacy & HUD Hardening**: Gated verbose debug logging in `visualization_source.js` and `AwsDfdVisualizer.jsx` behind `config.debug` and removed node ID listings from the production HUD canvas.
- **Supply Chain & CI Gate Hardening**: Enforced non-zero exit codes on Bandit SAST scans, added production `npm audit --omit=dev --audit-level=high` gates, pinned `@splunk/webpack-configs` to `^7.0.3`, added `browserslist` override to `package.json`, and ensured `check_for_updates = 1` in `app.conf`.
- **Splunk 10.4.x Navigation Menu Assets (`appIconAlt.png`)**: Ingested dedicated 36×36 and 72×72 `appIconAlt.png` and `appIconAlt_2x.png` assets across both `static/` and `appserver/static/` to resolve blank icons in the Splunk Web top navigation Apps dropdown.
- **Visualizer Picker Thumbnail Restoration (`preview.png`)**: Restored the high-contrast v2.8.4 vector preview icon under `appserver/static/visualizations/AWS-DFD-Visualizer/` and `static/visualizations/AWS-DFD-Visualizer/`, replacing the washed-out full-screen diagram screenshot that degraded legibility in the Splunk Search Visualization Picker.
- **User Guide Interactive Hierarchy Blueprint Restoration**: Restored the comprehensive Zero-Trust Hierarchy layout demonstration in `default/data/ui/views/user_guide.xml` featuring `Developer User` (`AWS::IAM::User`) in the Identity Plane with its companion live inspector table panel.

---

# Release Notes: AWS-DFD-Visualizer v2.8.5

**Release Date:** August 27, 2026  
**Framework:** Splunk Unified Dashboard Framework (Dashboard Studio) & Classic SimpleXML  
**Target Environment:** DoD Impact Level 5 (IL5) / NIST 800-53 / Zero-Trust Architecture  

---

## Overview

Version 2.8.5 is a foundational contract, catalog, and security release. It integrates full Azure V24 service icon catalogs, schema alias auto-detection for AWS Config, strict vertical Zero-Trust tier stratification, CWE-79 XSS URL/token hardening, and canonical Zero-Trust plane enum exact resolution (`Policy_Plane`, `Identity_Plane`, `Control_Plane`, `Data_Plane`).

---

## 🛡️ Zero-Trust Plane Resolution & Schema Contract

- **Canonical Zero-Trust Enum Exact-Match Resolution**: Fixed plane resolution logic to perform case-insensitive exact matching against the four canonical `ZERO_TRUST_PLANES` enum values (`Policy_Plane`, `Identity_Plane`, `Control_Plane`, `Data_Plane`) prior to keyword regex evaluation. Ensures SPL specifying `plane="Policy_Plane"` correctly lands within the Policy plane hull (`🛡️ POLICY_PLANE`).
- **Strict Tier Stratification (`strictPlanes`)**: Added `strictPlanes` configuration in Formatter UI, `visualizations.conf`, and React layout engine to enforce distinct vertical tier stratification in Hierarchy and Zero-Trust layouts without vertical collapse.
- **Zero-Trust Containment Decoupling**: Hardened `resolveHierarchy` so that Policy and Identity plane compute nodes automatically parent directly to `GLOBAL_ROOT` regardless of `subnetId` or `vpcId` values. Prevents policy/identity resources from nesting inside subnet/VPC container hulls and suppresses unintended dummy subnet generation.
- **Field Precedence Hardening**: Clarified and aligned field evaluation precedence across `plane` → `src_plane` → `dest_plane` → `zone_name` → `group` → `vpcId` → `container`.

---

## 🎨 Multi-Cloud Icon & Stencil Catalogs (Azure V24 + AWS Config)

- **Official Azure V24 Catalog Ingest**: Added over 700 official Microsoft Azure V24 service icons with build-time catalog generation and category fallback trees (Compute, Networking, Security, Storage, Web, AI, Databases).
- **AWS Config Semantic Schema Aliases**: Auto-detects and binds AWS Config schema fields (`resourceType` + `resourceName` / `resourceId` / `targetResourceId`) directly to official AWS Architecture icons and node cards without requiring explicit SPL `eval` statements.
- **Automated Catalog Tooling**: Added `scripts/generate-stencil-catalog.js` and `scripts/validate-stencils.js` to automatically index on-disk stencils and validate SVG integrity at build time.

---

## 🔒 Security Hardening (CWE-79 Remediation)

- **Fallback & Missing Image URL Allowlist**: Implemented `sanitizeFallbackUrl` and `missingImageURL` validation to reject untrusted external URL schemes (`javascript:`, `data:`, arbitrary external domains) and safely fall back to `generic.svg`.
- **Drilldown Token Sanitization**: Hardened token interpolation and drilldown handlers via `sanitizeSplunkToken`, preserving SPL structural syntax while escaping malicious injection payloads in node drilldown parameters.

---

## 🧪 Testing and Quality Assurance

- **58 Passing Cypress Component Specs**: Comprehensive test coverage across multi-cloud provider detection, hybrid plane assignment, strict tier stratification, dynamic link bundling, and security validations.
- **Splunk AppInspect 0/0/0**: Fully validated against Splunk AppInspect with 0 errors, 0 warnings, and 0 failures.

---

# Release Notes: AWS-DFD-Visualizer v2.8.4

**Release Date:** August 6, 2026
**Framework:** Splunk Unified Dashboard Framework (Dashboard Studio) & Classic SimpleXML
**Target Environment:** DoD Impact Level 5 (IL5) / NIST 800-53 / Zero-Trust Architecture

---

## Overview

Version 2.8.4 is an emergency release that removes all commercial licensing restrictions, overlays, and limits, enabling unlimited, restriction-free data flow diagram rendering. The 1,000-node display cap has also been lifted to support large-scale enterprise deployments without truncation.

---

## 🔑 Licensing Removal & Unlimited Node Layouts

- **Emergency Licensing Constraints Removal**: All licensing validation code, Base64 parser checks, tier checks, and commercial licensing enforcement constraints have been completely removed.
- **Removed Licensing UI Elements**: 
  - The glassmorphic "License Capacity Exceeded" warning block overlay that restricted unlicensed datasets exceeding 50 nodes.
  - The "License Key" HUD console button and its settings configurations/text areas.
  - The "Licensing" section options in the Splunk Format panel (`formatter.html`).
  - Local storage key bindings (`aws_dfd_license_key`) and inputs.
- **Removed 1,000-Node Display Cap**: Lifted the 1,000-node rendering cap to allow displaying complete, high-density topologies without truncation. Large datasets (>500 nodes) still trigger a performance warning banner recommending data filtering, but the display is no longer capped.
- **License Update in Documentation**: Replaced licensing options and billing notes in `README.MD`, `SPLUNKBASE_LISTING.md`, and `user_guide.xml` with references to the open Apache License 2.0 standard.

---

## 🧪 Testing and Quality Assurance

- **Cypress Test Refactoring**: Updated Cypress component specs to align with the licensing removal. Removed test suites verifying license keys, local storage persistence, and licensing block screens.
- **High-Volume Verification**: Refactored the high-volume rendering test case to verify that a dataset with 1,200 nodes renders completely (1,200 nodes and their connections draw on the canvas) and the warning banner no longer claims the display is capped.
- **Webpack & AppInspect Validation**: Built production Webpack bundle cleanly. Verified all 37 Cypress component tests pass successfully. Passed Splunk AppInspect with 0 errors, 0 warnings, and 0 failures.

---

# Release Notes: AWS-DFD-Visualizer v2.8.3

**Release Date:** July 9, 2026
**Framework:** Splunk Unified Dashboard Framework (Dashboard Studio) & Classic SimpleXML
**Target Environment:** DoD Impact Level 5 (IL5) / NIST 800-53 / Zero-Trust Architecture

---

## Overview

Version 2.8.3 is a minor feature and security hardening release introducing native edge bundling/weighting for high-volume network environments, user-defined custom status color palettes via the Splunk Format panel UI, and strict CWE-79 input sanitization controls for Visualizer options.

---

## ⚡ Feature: Native Edge Bundling & Logarithmic Weight Scaling (Req-1)

AWS-DFD-Visualizer now automatically bundles overlapping connections to improve render performance and layout legibility.

- **Deduplication & Counter**: The data aggregation pipeline clusters parallel records sharing identical source and target endpoints into a single edge containing a `count` attribute.
- **Logarithmic Stroke Weight**: Links scale their rendered path thickness logarithmically based on the row count:
  ```javascript
  strokeWidth = Math.min(10, 2 + Math.log2(count + 1))
  ```
  Single rows draw at a baseline 2.5px width, while high-volume traffic (50+ rows) scales up to 10px to visually signify volume. React owns this visual SVG attribute directly (React-D3 SoC rule preserved).
- **Hover Count Badge**: Hovering on a weighted edge displays a blue tooltip/badge containing the aggregated row counts (e.g. `×42 rows`) under the connection label.

---

## 🎨 Feature: Configurable Custom Status Palettes (Req-2)

Enables dynamic, UI-driven color overrides for custom telemetry status codes.

- **Format Panel Integration**: Adds a "Custom Status Palette" text input in the Format options panel (`formatter.html`) to allow mapping custom values to hex colors (e.g., `NonCompliant=#FF6B6B,EXEMPT=#4ECB71`).
- **Unified Highlight Engine**: Replaces two pre-existing diverging inline methods in `LinkLabel` and `NodeCard` with a module-level `buildStatusHighlight(status, customPaletteMap)` helper.
- **Priority Defenses**: Custom visual overrides augment rather than replace core built-in safety highlights. Crucial life-cycle states (like `ResourceDeleted` dimming/opacity and `ResourceNotRecorded` dashed styling) take absolute precedence and cannot be disabled.

---

## 🔒 Security & XSS Mitigation (CWE-79 / STIG)

- **Palette Input Sanitization**: The status palette configuration parser applies strict key allow-listing (`/^[a-zA-Z0-9\-_\s]{1,64}$/`) and value format validation (`/^#[0-9A-Fa-f]{6}$/`). Malicious script tags or special character payloads are safely stripped and ignored before DOM rendering.
- **AppInspect Cleanliness**: The codebase compiles with 0 warnings, 0 failures, and 0 errors, meeting the zero-tolerance criteria for Splunk AppInspect.

---

## 🧪 Testing and Quality Assurance

- **5 New Cypress Integration Tests**:
  - `TC-AUT-v2.8.3-A Spec A`: Mounts 50 duplicate paths to confirm 1 aggregated edge path is rendered with weight scaling.
  - `TC-AUT-v2.8.3-A Spec B`: Asserts single-row baseline edge width resolves to baseline.
  - `TC-AUT-v2.8.3-B Spec A`: Verifies custom palette mapping maps status to border colors.
  - `TC-AUT-v2.8.3-B Spec B`: Asserts malicious `<script>` injection attempts are safely stripped from the SVG.
  - `TC-AUT-v2.8.3-B Spec C`: Verifies `ResourceDeleted` built-in dimming rules override custom palette color mappings.

---

# Release Notes: AWS-DFD-Visualizer v2.8.0

**Release Date:** June 18, 2026
**Framework:** Splunk Unified Dashboard Framework (Dashboard Studio) & Classic SimpleXML
**Target Environment:** DoD Impact Level 5 (IL5) / NIST 800-53 / Zero-Trust Architecture

---

## Overview

Version 2.8.0 is a **major feature release** delivering five pillars of advancement: Multi-Cloud Service Provider (CSP) rendering for hybrid AWS/Azure/GCP environments, a fully hardened Zero-Trust Static Blueprint Layout Engine for IL5 RMF audit compliance, commercial license enforcement, advanced security hardening (STIG/NIST), and a complete suite of rendering quality, performance, and UX polish fixes. This release encompasses work from 7 engineering sessions (June 2 – June 18, 2026).

---

## 🌐 Feature: Multi-Cloud Service Provider (CSP) Extension

AWS-DFD-Visualizer now renders hybrid and multi-cloud architectures — AWS, Microsoft Azure, and Google Cloud Platform — on a single canvas.

- **Dynamic CSP Auto-Detection:** A dataset-wide voting algorithm scans all incoming resource IDs and types to automatically select the dominant cloud provider (`aws`, `azure`, `gcp`). Manual override available via the `cspStencilSet` formatter option.
- **Per-Node Stencil Resolution:** Individual node cards resolve their own provider stencils independently, enabling true hybrid rendering where AWS EC2 instances, Azure Virtual Machines, and GCP Compute Engines appear side-by-side with accurate vendor icons.
- **Recursive Multi-Tier Container Layout:** The layout engine now processes arbitrary container nesting depth (e.g., Subscription → Resource Group → VNet → Subnet) using recursive post-order/pre-order traversal, replacing the previous 2-level hardcoded VPC/Subnet structure.
- **Azure & GCP SVG Asset Library:** Azure and GCP architecture SVG stencils are deployed to `appserver/static/icons/azure/` and `appserver/static/icons/gcp/` respectively, maintaining strict `755`/`644` AppInspect-compliant permissions.
- **Dynamic URL Subpath Resolution:** Icon base paths now resolve dynamically via `window.Splunk.util.make_full_url` to support non-default Splunk web mount locations (e.g., `/splunk/` prefix environments).

---

## 🏛️ Feature: Zero-Trust Static Blueprint Engine (IL5 RMF Audit Mode)

A fully deterministic, physics-free layout engine for producing reproducible, audit-ready network topology diagrams.

- **Three-Plane Swimlane Architecture:** Resources are automatically sorted into Identity Plane (top), Policy & Control Plane (middle), and Infrastructure / Data Plane (bottom) using resource type classification. Empty planes display annotated placeholder banners rather than blank space.
- **Nested VPC/Subnet Enclosures:** VPC and Subnet containers are rendered as labeled nested bounding boxes with deterministic coordinate assignment — no physics jitter, no variation between renders.
- **Orthogonal Manhattan Routing:** All inter-node connections use clamped-radius rounded orthogonal paths (`Q` Bezier arcs), giving diagrams a clean, formal blueprint appearance suitable for DoD briefings.
- **SSH/22 Compliance Interception:** Links targeting nodes with non-compliant security groups or `status=violation` are automatically routed in Vibrant Red (`#FF0000`) with dashed line styling (`stroke-dasharray: 4,4`), providing an instant visual audit signal for open SSH ingress violations.
- **Concentric Security Group Envelopes:** Security group compliance state is rendered as concentric ring overlays around compute node cards (Green = compliant, Red = non-compliant).
- **Static Blueprint Group Layout:** The `clusterBy=group` + `layoutMode=Hierarchy` combination now routes through a fully static deterministic layout engine, bypassing the Splunk Dashboard Engine rendering bug that previously ignored `clusterBy`.
- **Dynamic viewBox Height:** Canvas height auto-expands to fit actual VPC container heights, eliminating the vertical clipping and extreme bottom whitespace seen in prior releases.
- **Reversed Arrow Correction:** Fixed a D3 link aggregation bug where bidirectional edge deduplication reversed arrowhead direction. Primary flow direction is now preserved.
- **Two-Pass Link Rendering:** Link paths and link label capsules are rendered in separate SVG passes, guaranteeing that white label backgrounds always occlude the lines beneath them — fixing the "label behind line" visual artifact.

---

## 🔒 Feature: STIG Hardening & Security Compliance

- **Text-Only DOM Rendering Policy:** Formally documented and enforced a strict `dangerouslySetInnerHTML` and D3 `.html()` ban. All dynamic strings are set via React standard string interpolation to prevent DOM-Based XSS (CWE-79).
- **SPL Injection Sanitization:** `sanitizeSplunkToken` now applies a strict regex allow-list query check (rather than blocklist), hardening drilldown token interpolation against SPL injection payloads.
- **DoS Circuit Breaker:** A client-side guard blocks rendering and displays a full-screen warning if raw row count exceeds 5,000 records, preventing browser thread exhaustion from adversarial or misconfigured queries.
- **SVG & Draw.io Export Scanning:** Exported SVG and Draw.io XML files are scanned for embedded `<script>` tags before download. Any file containing dynamic script injection is blocked with local diagnostic audit reporting and zero outbound telemetry.
- **Dependency Remediations:** Upgraded `shell-quote` to `1.8.4` (CVE patch), `form-data` to `4.0.6` (GHSA-hmw2-7cc7-3qxx), and added `uuid` override to `11.1.1`. All packages pass `npm audit` clean.
- **CI/CD Hardening:** Pinned TruffleHog to `v3.95.5` stable tag; added explicit `contents: read` permissions to GitHub Actions workflow to resolve CodeQL workflow permission alerts.

---

## 🔑 Feature: Commercial License Enforcement

- **Free / Developer Tier:** Unlicensed instances cap rendering at 50 nodes. Datasets exceeding this threshold display a glassmorphic "License Capacity Exceeded" overlay with tier upgrade call-to-action.
- **Enterprise / Sovereign License Parsing:** Base64-encoded license keys are validated entirely client-side (no network calls) — supporting air-gapped DoD IL5 environments. Validation checks signature, tier, client, expiration date, and node capacity.
- **License HUD Indicator:** Licensed instances display tier status (`Enterprise` / `Sovereign`) in the debug HUD.
- **Formatter Panel Integration:** A "Licensing" section is exposed in the Splunk Format panel (`formatter.html`) allowing administrators to enter license keys without editing XML.

---

## ⚡ Feature: Performance & Physics Engine Upgrades

- **Zero-Latency Layout Bypass:** Graphs with fewer than 100 nodes now pre-tick 300 physics simulation cycles synchronously before first render — eliminating the visible "settling" animation in operational briefings.
- **Batched requestAnimationFrame Layout:** Graphs with 150+ nodes process physics in 30-tick batches via `requestAnimationFrame`, with a glassmorphic loading overlay, preventing UI thread blocking on large topologies.
- **Rectangular Collision Force (`rectCollide`):** Replaced the circular `forceCollide` radius with a custom D3 force that accounts for actual card rectangular bounds (`280×100`px default), eliminating horizontal card overlaps and excessive vertical gaps.
- **D3 Submodule Tree-Shaking:** Replaced monolithic `import * as d3` with explicit submodule imports (`d3-array`, `d3-selection`, `d3-zoom`, `d3-drag`, `d3-polygon`, `d3-shape`, `d3-hierarchy`, `d3-force`) linked via a namespace bridge, reducing unused module weight.

---

## 🎨 Feature: Rendering Quality & UX Polish

- **Dynamic Edge Label Pill Width:** Edge label background capsules now auto-size to fit their text content using `Math.max(80, chars × fontSize × 0.58 + 24)px`. Fixes truncated long labels (e.g., "Core PDP/PEP Data Access Path", "Multi-Source PIP Query Engine") and violation labels with emoji prefixes.
- **Violation Label Sizing Fixed:** `⚠️ SSH/22` labels now compute pill width from the *full display string* (including the warning prefix), matching the HTTPS/443 capsule sizing behavior.
- **Cross-Link Routing for Same-Level Nodes:** In Blueprint Mode, links between horizontally adjacent same-row nodes now route side-to-side rather than wrapping through the midpoint elbow — producing cleaner, less tangled diagrams.
- **Arrowhead Clearance Padding:** Added 12px target offset to orthogonal path endpoints so arrowheads clear the type badge below node cards without overlapping.
- **Increased Grid Spacing:** Column gap increased 60px and row gap increased 30px across all layout presets to give link labels breathing room and eliminate label collisions (e.g., "Assume Role").
- **SSH/22 Label Float:** On same-row horizontal Zero-Trust links, the label midpoint is offset −22px above the line so the ⚠️ capsule floats clearly above the arrow.
- **Hover State Enhancements:** Node cards and edge labels scale to 115% on hover with text-shadow halos for improved legibility over dense diagrams.
- **Compliance Violation Indicators:** Container labels (VPCs, Subnets) append a live violation count (e.g., `Default VPC (1 Violation)`) in red when non-compliant security groups exist within them.
- **Resource Lifecycle Styling:** Deleted resources (`ResourceDeleted`) render with dashed borders and 60% opacity; stale config nodes drift with a CSS keyframe animation.
- **App Icon Corrected:** `appIcon.png` and `appIcon_2x.png` updated to Splunk-required `36×36` and `72×72` pixel dimensions respectively, with new navy/orange DFD graph branding. Deployed to both `appserver/static/` and `static/` (Classic XML path).

---

## 🧪 Testing & Quality

- **27 Cypress Component Tests Passing:** Test suite covers node count, link count, `viewBox` integrity, edge stroke attributes, ARN normalization, empty state handling, license gate trigger, and license key validation.
- **Splunk AppInspect:** `0 errors, 0 failures, 0 warnings` — maintained across all sessions.
- **Webpack Build:** `webpack compiled with 3 warnings` (known bundle-size advisory only, no errors).
- **CI/CD Pipeline:** 2-stage GitHub Actions pipeline (TruffleHog → Bandit → AppInspect → Node 22 Build → CycloneDX SBOM) passes green on `master`.

---

## 📦 Delivery Artifacts

| Artifact | Description |
|---|---|
| `AWS-DFD-Visualizer-2.8.0.spl` | Splunk app package — deploy via Splunk Web or `make deploy` |
| `bom.json` | CycloneDX SBOM (generated by CI via Syft) |
| `LESSONS_LEARNED.md` | New institutional memory doc for recurring bug patterns |
| `IMPLEMENTATION_PLAN.md` | Zero-Trust layout engine design specification |

---

## 🔄 Upgrade Notes

- **No breaking changes** to existing SPL query schemas — all existing `from`, `to`, `node_label`, `edge_label`, `vpcId`, `subnetId`, `securityGroups`, `stencil`, `status` columns are backward compatible.
- **New optional columns:** `cspStencilSet`, `node_drilldown`, `link_drilldown` — safely ignored if absent.
- **License key required** only for datasets > 50 nodes. Contact your account manager for Enterprise or Sovereign tier keys.
- **Formatter panel** (`format` button in Splunk) now exposes: CSP selector, License key input, Link text size, Node text size, Design layout density, Hierarchy direction.

---

# Release Notes: AWS-DFD-Visualizer v2.7.0

**Release Date:** June 1, 2026
**Framework:** Splunk Unified Dashboard Framework (Dashboard Studio) & Classic SimpleXML

## Overview
Version 2.7.0 introduces four major advanced visualizer capabilities to improve diagram portability, dense dashboard integration, visual stabilization, and client-side testing:


## Major Features & Enhancements

### 1. Export to draw.io XML
* **Portability:** Added an "Export to draw.io" button in the HUD overlay. Clicking this button dynamically generates an uncompressed, standard mxGraphModel XML diagram of the current network state, including node placement coordinates, nested subnet/VPC shapes, edge connection paths, and security compliance coloration.

### 2. SPL → D3 Live Feed CSV Parser
* **Ad-hoc Console:** Implemented a collapsable CSV console overlay. Pasting a standard CSV edge table (with headers like `from,to,node_label,vpcId,subnetId,securityGroups`) allows users to immediately render and test custom diagram topologies client-side without executing backend Splunk searches.

### 3. Dashboard Layout Optimization (Compact Layouts)
* **Density Scaling:** Introduced a "Dashboard Layout" formatter setting (`compact`, `default`, `expanded`). Selecting `compact` automatically down-scales compute node card boundaries, font sizes, padding metrics, and grid gaps, making it optimal for dense, multi-panel Splunk dashboards.

### 4. Alternative Physics Models & shakeTowards Stabilization
* **Alternate Formats:** Added `physicsModel` configurations (`classic`, `cluster`, `horizontal-stack`) to adjust node spacing and group alignments in Auto mode.
* **Directional Pull:** Added `shakeTowards` option (`none`, `center`, `top`, `bottom`, `left`, `right`) to gently pull isolated nodes toward specific screen bounds to prevent layout drifts.

---

# Release Notes: AWS-DFD-Visualizer v2.6.2

**Release Date:** June 1, 2026
**Framework:** Splunk Unified Dashboard Framework (Dashboard Studio) & Classic SimpleXML

## Overview
Version 2.6.2 introduces the **Zero-Trust Static Deterministic Layout Engine (IL5 RMF Audit Mode)**. This release replaces the dynamic D3 force-directed physics engine with a 100% reproducible, static, nested-box network topology visualizer designed to meet DoD Impact Level 5 (IL5) Risk Management Framework (RMF) auditing requirements.

## Major Features & Enhancements

### 1. Pure Deterministic Layout Engine
* **Two-Pass Layout Engine:** Developed custom Bottom-Up Dimensioning (`computeDimensions`) and Top-Down Coordinate Allocation (`assignCoordinates`) to render a predictable grid topology without physics jitter.
* **Canvas Expansion:** Expanded the viewport viewBox boundary to $1200 \times 1400$ to prevent vertical layout clipping across high-density nodes.
* **Physics & Drag Lockout:** Draggability and D3 tick calculations are completely frozen when Zero-Trust layout mode is active.

### 2. Segmented Zero-Trust Planes (Swimlanes)
* **Identity Plane Toolbar:** Locked unassociated IAM roles, users, and policy nodes horizontally at the top of the canvas to clarify identity boundaries.
* **Policy & Control Plane:** Locked global network assets (AWS WAF, CloudFront distributions) centered horizontally between identity and infrastructure boundaries.
* **Infrastructure Plane:** Nested VPC containers and subnet enclosures are placed strictly within the lower infrastructure bounds.
* **Decorations:** Added distinct background bands, swimlane labels, and center-aligned placeholders for empty planes to improve layout scannability.

### 3. Mid-Flight Compliance Interception & Manhattan Routing
* **Orthogonal Manhattan Paths:** Routed connecting lines using rounded, orthogonal Manhattan vectors.
* **Clamped Corner Radius ($\hat{R}$):** Curvature radius dynamically clamps to prevent loop overlaps on high-density node clusters.
* **Interception Interrogation:** Interrogates target security posture mid-flight. Port 22/SSH connections targeting non-compliant nodes are rendered in Vibrant Red with dashed line styles, while compliant links render in Vibrant Green.

### 4. Concentric Security Group Envelopes
* **Visual Compliance Envelopes:** Renders nested outer rings around compute nodes representing their associated security groups, colored by their compliance state (Green for compliant, Red for non-compliant) to make configurations immediately auditable.

---

# Release Notes: AWS-DFD-Visualizer v2.6.1

**Release Date:** May 22, 2026
**Framework:** Splunk Unified Dashboard Framework (Dashboard Studio) & Classic SimpleXML

## Overview
Version 2.6.1 delivers all Critical, High, and Medium enhancements prioritized in the May 2026 backlog. This release introduces advanced data formatting for edge-case AWS Config environments, robust zero-trust grouping visualizers, and interactive token integration for complex Splunk dashboard workflows.

## Major Features & Enhancements

### 1. Robust Data Normalization & Edge Guarding
* **ARN-Safe Node Normalization:** ARNs passed as `resourceId` (e.g., Lambda, S3, Firehose) containing colons and slashes no longer crash D3 physics math. They are slugged internally while preserving the original ARN for display.
* **Bidirectional Edge Deduplication:** Complex AWS Config data mapping relationships on both ends (A→B and B→A) are now deduplicated via a canonical sorting algorithm `[from,to].sort().join('|')` to prevent D3 force stacking and graph collapse.
* **Null Label Fallbacks:** Automatically falls back to parsing short, human-readable labels from full ARNs if `resourceName` is missing in the telemetry.

### 2. Zero-Trust & Architecture Layouts
* **ZTA Pillar Cluster Hulls:** Nodes can now be logically grouped into convex polygons representing distinct Zero Trust boundaries (Identity, Network, Data, Visibility).
* **Region/VPC Swim Lanes:** Floating resources can now be constrained using `forceX/forceY` logic to pull them into distinct Region or VPC horizontal bands.
* **Hierarchical Tree Mode:** Added `layoutMode="hierarchy"` toggle for use cases better represented as top-down trees rather than standard force graphs.
* **Control Plane Boundaries:** Nodes flagged as Control Plane now render with distinct visual boundaries to isolate them from Data Plane workloads.

### 3. Interactive Dashboard Token Drilldowns
* **Advanced Token Integration:** Implemented an aggressive, capture-phase React listener (`onClickCapture`) to safely bypass D3 drag intercepts. Clicking a node now instantly pushes `tokenValue`, `tokenNode`, and `tokenToolTip` variables up to the Splunk dashboard framework so secondary panels can load dynamic SPL queries.

---

# Release Notes: AWS-DFD-Visualizer v2.5.19 (Cumulative Update)

**Release Date:** May 10, 2026
**Framework:** Splunk Unified Dashboard Framework (Dashboard Studio) & Classic SimpleXML

## Overview
Version 2.5.19 is a major cumulative update (rolling up hotfixes 2.5.9 through 2.5.19) that completely hardens the React/D3 migration for Splunk Dashboard Studio. It resolves multiple critical rendering bugs, theme detection failures, and SPL parsing edge-cases, ensuring production-ready stability for both Dark Mode NOC dashboards and Classic SimpleXML layouts.

## Engineering Improvements
* **Cypress Component Testing:** We have fully decoupled the React rendering layer from Splunk UI dependencies, enabling a robust Cypress headless testing pipeline. Node physics (D3) and mathematical coordinate mapping are now automatically verified before `.spl` compilation, eliminating manual "upload-and-pray" cycles.
* **Theme Hook & AMD Module Removal:** Ripped out failing `@splunk/themes` dependencies that caused silent React unmounts (White Screen of Death) and resolved the AMD `CustomVizClassDef is not a constructor` wrapper issue natively at the Webpack layer via `libraryExport: 'default'`.

## Bug Fixes
* **White Box Render Bug in Dashboard Studio:** The visualizer now features robust dark mode detection tailored for Dashboard Studio. It intercepts `$config` payloads to correctly trigger dark themes when `"backgroundColor": "#000000"` is detected, and forces the container background to `transparent` so it seamlessly inherits the exact Splunk dashboard panel color behind it.
* **SPL Column Fallback Parsing Error:** Fixed an issue where queries lacking a specific `node_label` field incorrectly fell back to the 4th column (`edge_label`), mislabeling nodes with connection protocols (e.g., "HTTPS" instead of "Internet").
* **D3 Physics Engine NaN Collapse:** Fixed a catastrophic division-by-zero math cascade in D3's `forceCollide` algorithm. Nodes now instantiate with a random spatial jitter algorithm (`Math.random() * 50 - 25`), preventing perfectly stacked coordinates from crashing the SVG renderer.
* **Dashboard Studio Results Support:** Added fallback support to process object arrays (`data.results`) natively passed by Dashboard Studio instead of forcing Classic SimpleXML row arrays (`data.rows`).
* **SVG Coordinate Scaling:** Added an explicit `viewBox="0 0 1200 1000"` and a hardcoded `minHeight: 400px` to decouple the visualization from Splunk's bounding box logic, forcing the map to scale dynamically into any panel size without clipping.

---

# Release Notes: AWS-DFD-Visualizer v2.5.8

**Release Date:** May 5, 2026
**Framework:** Splunk Unified Dashboard Framework (Dashboard Studio) & Legacy Simple XML Compatible

## Overview
Version 2.5.8 represents a major architectural overhaul. The legacy Simple XML Backbone.js visualization has been entirely rewritten into a modern, native React component using the Splunk UI Toolkit (`@splunk/react-ui`). This ensures full compatibility with Splunk Dashboard Studio, allowing you to migrate your AWS network gap analysis dashboards to the modern framework without breaking custom visualizations.

## Major Features & Enhancements

### 1. Dashboard Studio Modernization (TECH-003)
* **React/D3 Hybrid Architecture:** The visualization now strictly separates concerns. D3 handles the heavy mathematical physics calculations (force simulation, collision, links), while React exclusively manages DOM rendering (`<NodeCard>`, `<Link>`). This resolves performance bottlenecks and prevents "ghost DOM elements" when Splunk state changes.
* **Constrained Zoom/Pan:** The `d3.zoom()` functionality is now constrained via `scaleExtent`, preventing users from infinitely panning into blank white space.
* **Empty States:** The visualizer now gracefully handles queries returning 0 results by displaying a clean "No data found" UI standard to Splunk, rather than rendering a broken blank panel.

### 2. Stencil Decoupling Engine (BUG-001)
* **Explicit Icon Mapping:** The visualization no longer relies exclusively on string-matching the display node names to determine which AWS stencil to draw. It now accepts `icon` or `stencil` columns in your SPL payload.
* **Graceful Degradation:** If an explicit `icon`/`stencil` is missing from the search results, the visualizer continues to support legacy fallback logic (string-matching on `type`, `id`, and `node_label`).
* **Semantic Normalization:** The mapping engine is now case-insensitive, seamlessly handling messy Splunk data (e.g., matching "lambda", "Lambda", or "LAMBDA").
* **Static Stencils:** We removed the experimental "flowing" zero-trust animations. The component now correctly renders static, rich AWS Stencil cards with shadows and explicit grouping zones.

### 3. Edge Labeling for Ports/Protocols (ENH-002)
* **Link Text Support:** Added native support for rendering metadata directly on the D3 connecting links. You no longer need to artificially concatenate ports/protocols into node names in your SPL.
* **Collision Prevention (Halo):** Edge labels now render with a white, semi-transparent rounded rectangle "halo" behind the text. This guarantees high readability when paths cross grid lines or overlapping nodes.

## Documentation
* Added `README_STENCILS.md` to the package root. This provides a complete dictionary of all exact strings supported by the visualization (e.g., `WAFV2`, `EC2`, `ALB`, `CLOUDTRAIL`) and instructions on how to use the new `stencil` column in SPL.

## Build & Security
* **AppInspect Hardened:** Version 2.5.8 successfully passes all rigorous Splunk Cloud `splunk-appinspect` checks with 0 errors, 0 failures, and 0 warnings.
* **Dependencies:** Clean NPM security audit (0 vulnerabilities found across all 483 sub-modules). Updated dependencies to `@splunk/webpack-configs: latest`.
* **Makefile Integration:** Reconfigured the Makefile to correctly execute `npm run build` using Webpack before packaging, preventing build desynchronization.
