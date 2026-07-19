# Crowdsourced Traffic Violation Reporting & Enforcement Platform
### Product Requirements & Implementation Planning Document

**Document version:** 1.0
**Date:** 19 July 2026
**Status:** Draft for team review
**Owner:** [Your Name]
**Audience:** Product, Design (mock screens), Engineering, Legal/Compliance stakeholders

---

## 1. Executive Summary

Traffic rule enforcement in India suffers from a structural imbalance: the number of traffic police is far too small relative to the number of road users and vehicles. As a result, violations (wrong-side driving, signal jumping, no-helmet, no-seatbelt, illegal parking, triple-riding, mobile use while driving, etc.) go largely unpunished, which normalizes rule-breaking.

This platform crowdsources traffic monitoring to citizens. Any citizen can capture photo/video evidence of a violation and submit it through a mobile-friendly web portal. Traffic police review the submitted evidence through an administrative portal, validate it, and issue challans (fines) to the offending vehicle. The goal is to multiply enforcement capacity using the public as a distributed sensor network, without needing a proportional increase in police headcount.

**Core value proposition:**
- **For citizens:** A safer, more disciplined road environment; a channel to report dangerous behavior; optional recognition/reward for verified contributions.
- **For police / RTO:** A force-multiplier that scales enforcement, with structured, evidence-backed cases that reduce manual field effort.
- **For government:** Improved road safety metrics, higher compliance, additional challan revenue, data-driven insight into violation hotspots.

---

## 2. Problem Statement & Goals

### 2.1 Problem
- Police-to-citizen ratio is too low for effective monitoring.
- Violations are treated casually because the probability of getting caught is low.
- No easy, trusted channel for the public to report violations with valid evidence.

### 2.2 Goals (What success looks like)
- Enable any citizen to report a violation in under 60 seconds.
- Give police a single dashboard to triage, verify, and act on reports.
- Ensure every issued fine is backed by tamper-evident, legally admissible evidence.
- Reduce repeat violations in monitored areas measurably (target metric).

### 2.3 Non-Goals (Out of scope for v1)
- Automatic AI-only fining without human (police) review.
- Real-time live-video surveillance / CCTV integration (future phase).
- Replacing existing e-challan systems — instead, integrate with them.

---

## 3. Key Design Challenges to Solve

These are the "hard problems" that make or break this product. The team must design explicitly for each.

| # | Challenge | Why it matters | Approach in this document |
|---|-----------|----------------|---------------------------|
| 1 | **False / malicious reports** | People may report enemies, edit photos, or spam. | Multi-step verification, reporter reputation score, penalties for false reports. |
| 2 | **Evidence integrity / tampering** | A fine must survive legal challenge. | Capture metadata (GPS, timestamp), server-side hashing, prefer in-app capture over uploads, no post-capture editing. |
| 3 | **Reporter privacy & safety** | Reporters could face retaliation. | Reporter identity hidden from offender; only police see it. |
| 4 | **Offender due process** | Fines must be contestable. | Dispute/appeal workflow; offender can view evidence. |
| 5 | **Distracted-driving risk** | Reporting while driving is itself dangerous. | Discourage self-driving capture; encourage passenger/pedestrian reporting; warnings. |
| 6 | **Incentive abuse** | Rewards can drive spam. | Reward only *verified & fined* reports; cap and monitor. |
| 7 | **Scale & data volume** | Video/photo storage is heavy. | Cloud object storage, compression, retention policy. |
| 8 | **Legal admissibility** | Must align with Motor Vehicles Act & IT Act. | Legal review before launch; align with existing RTO/challan systems. |

---

## 4. User Roles & Personas

| Role | Description | Primary Access |
|------|-------------|----------------|
| **Reporter (Citizen)** | Registered public user who submits violation reports. | Mobile web portal |
| **Anonymous / Guest** | (Optional) Can view info but must register to submit. | Mobile web portal |
| **Traffic Police Officer / Reviewer** | Reviews, validates, rejects, or escalates reports. | Admin/Police portal |
| **Supervisor / Admin (Police Dept)** | Manages officers, jurisdictions, oversees quality, handles disputes. | Admin portal |
| **RTO / Challan System (Integration)** | Receives verified violations, issues official challans. | API integration |
| **Offender (Vehicle Owner)** | Receives fine notice; can view evidence and dispute. | Notification + lookup portal |
| **System Administrator** | Manages platform, configuration, user roles. | Admin console |

---

## 5. Functional Requirements

### 5.1 Reporter (Citizen) — Mobile Web Portal

**Registration & Profile**
- FR-1.1: Register using mobile number + OTP (and optionally email).
- FR-1.2: Complete KYC-lite profile (name, mobile verified). Aadhaar/DL linkage optional for higher trust tier.
- FR-1.3: View own reputation/trust score and report history.

**Submitting a Violation**
- FR-1.4: Capture photo and/or short video **within the app/web (in-browser camera)** — this is the preferred path to preserve integrity. Uploading from gallery is allowed but flagged as lower-trust.
- FR-1.5: Auto-capture metadata: GPS location, timestamp, device info.
- FR-1.6: Select violation type from a predefined list (see Section 8).
- FR-1.7: Auto-detect/enter the offending vehicle's **number plate** (manual entry mandatory; OCR assist optional).
- FR-1.8: Auto-detect location on a map; allow manual correction of the incident location.
- FR-1.9: Add optional description / notes.
- FR-1.10: Review and submit; receive a unique **Report Reference ID**.
- FR-1.11: Cannot edit evidence after capture (only add textual notes before submission).

**Tracking**
- FR-1.12: View status of each submitted report: *Submitted → Under Review → Verified/Rejected → Fine Issued → Closed*.
- FR-1.13: Receive notifications on status changes (SMS/push/email).
- FR-1.14: (Optional) View reward/points earned for verified reports.

**Safety & Guidance**
- FR-1.15: Show a mandatory safety disclaimer: "Do not report while driving."
- FR-1.16: Show community guidelines and consequences of false reporting.

### 5.2 Police Officer / Reviewer — Admin Portal

- FR-2.1: Secure login (official credentials, ideally SSO/govt ID + MFA).
- FR-2.2: View a queue/dashboard of incoming reports filtered by jurisdiction, date, violation type, status, priority.
- FR-2.3: Open a report to view: media (photo/video), map location, timestamp, vehicle number, reporter trust tier (identity masked unless needed for legal case).
- FR-2.4: Verify vehicle details against RTO/vehicle registration database (integration).
- FR-2.5: Actions: **Approve** (proceed to fine), **Reject** (with reason), **Request more info**, **Flag as duplicate**, **Escalate**.
- FR-2.6: On approval, issue/forward challan to the e-challan/RTO system with the violation category and fine amount.
- FR-2.7: Add internal notes and audit trail on every action.
- FR-2.8: Handle disputes raised by offenders.
- FR-2.9: Detect duplicate reports (same vehicle, location, time window).

### 5.3 Supervisor / Admin (Police Dept)

- FR-3.1: Manage officer accounts, assign jurisdictions.
- FR-3.2: View analytics: reports per area, approval/rejection rates, officer productivity, hotspots, violation trends.
- FR-3.3: Configure violation types and fine amounts (aligned to law).
- FR-3.4: Manage reporter trust rules and penalties.
- FR-3.5: Audit logs and compliance reports.

### 5.4 Offender (Vehicle Owner)

- FR-4.1: Receive fine notification (SMS/email) with Report Reference and payment link.
- FR-4.2: Look up the challan and **view the evidence** used against them.
- FR-4.3: Pay the fine online (integration with payment gateway / existing challan portal).
- FR-4.4: **Raise a dispute** with justification; track dispute status.

### 5.5 System / Platform

- FR-5.1: Store evidence in secure cloud storage with server-side hash (tamper-evidence).
- FR-5.2: Maintain complete audit trail for every report and action.
- FR-5.3: Role-based access control (RBAC).
- FR-5.4: Notification engine (SMS/email/push).
- FR-5.5: Data retention & purge policy for media.
- FR-5.6: Integration APIs (RTO vehicle DB, e-challan, payment gateway).

---

## 6. Anti-Abuse & Trust Model (Critical)

To prevent misuse, the platform must implement a layered trust system:

1. **Reporter Reputation Score**
   - Starts neutral; increases with verified reports, decreases with rejected/false ones.
   - High-trust reporters' submissions get faster review; low-trust get extra scrutiny.

2. **False Report Penalties**
   - Repeated rejected/malicious reports → warnings → temporary suspension → permanent ban.
   - Deliberately fabricated evidence → account ban + possible legal referral.

3. **Evidence Integrity Rules**
   - In-app capture strongly preferred; uploads flagged.
   - Required metadata (GPS, timestamp) auto-attached.
   - Server hashes media on receipt; no client-side edits allowed.

4. **Duplicate Detection**
   - System flags multiple reports of the same vehicle/location/time.

5. **Human-in-the-loop**
   - No fine is ever issued without police approval in v1.

6. **Privacy Protections**
   - Offender never sees reporter identity.
   - Reporter PII is encrypted and access-controlled.

---

## 7. Non-Functional Requirements

| Category | Requirement |
|----------|-------------|
| **Performance** | Report submission < 3s (excluding media upload); portal loads < 2s. |
| **Scalability** | Support state/city-level scale; handle spikes; horizontally scalable. |
| **Availability** | 99.5%+ uptime target. |
| **Security** | Encryption in transit (TLS) and at rest; OWASP Top 10 hardening; MFA for police. |
| **Privacy** | Compliant with India's DPDP Act 2023; data minimization; consent. |
| **Mobile-first** | Responsive web, optimized for low-end Android devices & patchy networks. |
| **Localization** | Multi-language (English, Hindi, regional languages). |
| **Accessibility** | WCAG 2.1 AA where feasible. |
| **Auditability** | Immutable audit logs for all enforcement actions. |
| **Offline tolerance** | Draft report locally if network drops; submit when reconnected. |

---

## 8. Violation Types (Configurable Master List)

Aligned to the Motor Vehicles Act (amounts illustrative — Legal to finalize):

| Code | Violation | Typical Fine (₹) | Evidence needed |
|------|-----------|------------------|-----------------|
| V01 | Riding without helmet | 1,000 | Photo |
| V02 | No seatbelt | 1,000 | Photo |
| V03 | Signal / red-light jumping | 1,000–5,000 | Video preferred |
| V04 | Wrong-side / one-way driving | 1,100+ | Photo/Video |
| V05 | Triple riding (2-wheeler) | 1,000 | Photo |
| V06 | Using mobile while driving | 1,000–5,000 | Photo/Video |
| V07 | Illegal / no-parking | 500–1,000 | Photo |
| V08 | Overspeeding | 1,000–2,000 | Video (harder to prove) |
| V09 | Driving on footpath | 500+ | Photo |
| V10 | No number plate / defaced plate | varies | Photo |
| V11 | Blocking ambulance/emergency lane | high | Video |
| V12 | Drunk driving (report only, police must verify) | — | Report only |

> **Note:** Some violations (e.g., overspeeding, drunk driving) are hard to prove from a single photo — these should be routed for police field verification rather than direct fining.

---

## 9. Data Model (High-Level Entities)

- **User** (id, mobile, email, name, role, trust_score, status, created_at)
- **Report** (id, reference_id, reporter_id, violation_type, vehicle_number, location [lat/lng], address, timestamp, description, status, assigned_officer_id, created_at)
- **Evidence** (id, report_id, media_type, storage_url, hash, metadata_json, source [in-app/upload])
- **ReviewAction** (id, report_id, officer_id, action, reason, notes, timestamp)
- **Challan** (id, report_id, vehicle_number, violation_code, fine_amount, status, issued_at, payment_status)
- **Dispute** (id, challan_id, offender_contact, reason, status, resolution, timestamp)
- **Vehicle** (number, owner_ref, rc_details) — from RTO integration
- **Reward/Points** (id, user_id, report_id, points, reason) — optional
- **AuditLog** (id, entity, entity_id, actor_id, action, timestamp, meta)

---

## 10. Screen List for Mockups

### 10.1 Reporter (Mobile Web)
1. Splash / Landing page (value prop, login/register CTA)
2. Registration (mobile + OTP)
3. Login
4. Home / Dashboard (Report New Violation, My Reports, Trust Score)
5. **Capture Screen** (camera live view, photo/video toggle, safety warning)
6. **Report Details Form** (violation type dropdown, vehicle number, auto-location on map, notes)
7. Review & Submit (preview media + details)
8. Submission Success (Report Reference ID)
9. My Reports List (with status badges)
10. Report Detail / Status Tracker (timeline view)
11. Notifications
12. Profile & Trust Score
13. Community Guidelines / Safety disclaimer
14. Rewards/Points (optional)

### 10.2 Police / Admin Portal (Web/Desktop)
15. Login (with MFA)
16. Reports Queue / Dashboard (filters, priority, map view)
17. **Report Review Detail** (media viewer, map, metadata, vehicle lookup, action buttons)
18. Vehicle/RC verification panel
19. Issue Challan confirmation
20. Rejected/Duplicate handling
21. Disputes Management
22. Analytics Dashboard (hotspots, trends, officer stats)
23. Configuration (violation types, fines, jurisdictions)
24. User/Officer management
25. Audit Log viewer

### 10.3 Offender
26. Challan Lookup (by vehicle no. / reference)
27. Challan Detail + Evidence View
28. Payment
29. Raise Dispute form + tracking

---

## 11. Recommended Technology Stack

> Choose based on team skills; below is a pragmatic, scalable, cloud-friendly recommendation.

| Layer | Recommendation | Alternatives |
|-------|----------------|--------------|
| **Frontend (mobile web)** | React (PWA) or Next.js — responsive, installable, camera API | Angular, Vue, Flutter Web |
| **Admin portal** | React + component library (MUI/Ant Design) | Angular |
| **Backend / API** | Node.js (NestJS) or Java (Spring Boot) or Python (Django/FastAPI) | Go |
| **Database** | PostgreSQL (relational, geospatial via PostGIS) | MySQL |
| **Media storage** | Cloud object storage (AWS S3 / Azure Blob / GCP Storage) | MinIO (self-host) |
| **Auth** | OTP (SMS) + JWT; Keycloak/Auth0 for admin SSO+MFA | Firebase Auth |
| **Notifications** | SMS gateway (MSG91/Twilio), Email (SES), Web Push | — |
| **Maps/Geolocation** | Google Maps / Mapbox / OpenStreetMap | — |
| **OCR (number plate)** | Cloud Vision / Tesseract / dedicated ANPR model (optional, phase 2) | — |
| **Hosting/Infra** | Cloud (AWS/Azure/GCP) or NIC/GovCloud (MeghRaj) for govt | — |
| **CI/CD** | GitHub Actions / GitLab CI | Jenkins |
| **Monitoring** | Prometheus + Grafana, Sentry, ELK | — |

> **Government note:** For official deployment, consider hosting on **MeitY-empanelled cloud / NIC infrastructure** and integration with **Parivahan / Vahan (RTO)** and the **e-Challan** system.

---

## 12. Integrations Required

1. **Vahan / Parivahan (RTO)** — vehicle owner & RC details lookup.
2. **e-Challan System** — issue official challans.
3. **Payment Gateway** — fine collection (or route via existing challan portal).
4. **SMS/Email gateway** — OTP and notifications.
5. **Maps API** — location capture & display.
6. **(Optional) DigiLocker / Aadhaar** — reporter identity verification for higher trust tier.

---

## 13. Implementation Phases & Indicative Timeline

> Assumes a team of ~6–8 (1 PM, 1 designer, 2–3 frontend, 2 backend, 1 QA). Adjust to your team. **This is an estimate for planning — refine with the team.**

### Phase 0 — Discovery & Legal (2–3 weeks)
- Stakeholder alignment (police dept, RTO).
- Legal review (MV Act, IT Act, DPDP Act, evidence admissibility).
- Finalize violation list & fine matrix.
- Confirm integration feasibility (Vahan, e-Challan).

### Phase 1 — Design & Architecture (2–3 weeks)
- Finalize requirements & user flows.
- **Mock screens / UI design** (from Section 10).
- System architecture, data model, API contracts.
- Security & privacy design.

### Phase 2 — MVP Build (6–8 weeks)
- Reporter web app: register, capture, submit, track.
- Police portal: queue, review, approve/reject.
- Core backend, DB, media storage, auth, notifications.
- Basic anti-abuse (trust score, duplicate detection).
- *(Manual/mock challan issuance if e-Challan integration not yet ready.)*

### Phase 3 — Integrations & Enforcement (4–6 weeks)
- Vahan/RTO vehicle lookup.
- e-Challan / payment integration.
- Offender notification, evidence view, dispute flow.

### Phase 4 — Analytics, Hardening & Pilot (3–4 weeks)
- Admin analytics dashboard.
- Security testing / pen-test, load testing.
- **Pilot in one city/zone** with limited users.

### Phase 5 — Feedback, Scale & Rollout (ongoing)
- Incorporate pilot feedback.
- Reward system, gamification (optional).
- Scale to more jurisdictions; ANPR/OCR automation (phase 2 tech).

**Rough total to pilot-ready MVP:** ~4–5 months.

---

## 14. Success Metrics (KPIs)

- Number of reports submitted / week.
- % of reports verified & fined (quality indicator).
- % false/rejected reports (abuse indicator).
- Average police review time per report.
- Reduction in repeat violations in monitored zones.
- Challan revenue collected.
- Reporter retention & active users.
- Dispute rate & resolution time.

---

## 15. Risks & Mitigations

| Risk | Impact | Mitigation |
|------|--------|-----------|
| Misuse / false reports | High | Trust score, penalties, human review. |
| Legal admissibility of citizen evidence | High | Legal review, metadata + hashing, police verification. |
| Privacy / retaliation against reporters | High | Mask reporter identity, encrypt PII. |
| Distracted driving while reporting | High | Warnings; encourage passenger/pedestrian reporting. |
| Police adoption / workload | Medium | Good UX, filters, prioritization, analytics. |
| Data storage cost (video) | Medium | Compression, retention policy, tiered storage. |
| Integration delays (Vahan/e-Challan) | Medium | Mock/manual fallback for MVP. |
| Political/public backlash ("surveillance state") | Medium | Transparency, clear guidelines, due process. |

---

## 16. Open Questions for the Team

1. Will fines be issued directly, or will this only *feed* the existing e-Challan system?
2. Is there official buy-in from a specific traffic police department / city?
3. Should reporters be rewarded? If so, how (points, recognition, monetary)? What's the abuse risk budget?
4. What is the minimum evidence standard acceptable for each violation type?
5. Native mobile app vs. mobile web (PWA) for v1?
6. Data retention duration for media evidence?
7. How is reporter anonymity balanced against the offender's right to face their accuser legally?
8. Which city/zone for the pilot?

---

## 17. Appendix — Report Lifecycle (State Flow)

```
[Draft] → [Submitted] → [Under Review] → ┬→ [Verified] → [Challan Issued] → [Paid/Closed]
                                          │                     │
                                          │                     └→ [Disputed] → [Resolved/Overturned]
                                          ├→ [Rejected (reason)]
                                          ├→ [Duplicate]
                                          └→ [More Info Requested] → back to [Under Review]
```

---

*End of document. Please review Section 16 (Open Questions) before the design and planning kickoff.*
