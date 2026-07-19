# 🚦 RoadWatch — Crowdsourced Traffic Violation Reporting Platform

RoadWatch is a citizen-powered traffic violation reporting and enforcement system for
India. It lets the public capture photo/video evidence of traffic violations and submit
it through a mobile-friendly portal, where traffic police review the evidence and issue
challans (fines). The idea is to turn every road user into an extra set of eyes — a
distributed monitoring network that scales enforcement far beyond what the police
headcount alone can achieve.

---

## 🎯 The problem

Traffic rules in India are often treated casually because the probability of getting
caught is low. The root cause is structural:

- The number of traffic police is far too small relative to the number of road users
  and vehicles.
- Manual, on-the-spot enforcement can only cover a tiny fraction of roads at any moment.
- With low perceived risk of penalty, violations — no helmet, signal jumping,
  wrong-side driving, illegal parking, mobile use while driving, triple riding — become
  normalized.

The core issue is an **enforcement capacity gap**, not a lack of rules.

---

## 💡 The purpose

To meaningfully improve road-rule compliance **without** requiring a proportional
increase in the number of traffic police, by giving citizens a trusted, easy channel
to report violations with valid evidence — and giving police an efficient way to act
on those reports.

---

## 🧩 The solution

RoadWatch crowdsources traffic monitoring to the public while keeping enforcement
firmly in the hands of the authorities:

1. **Citizens report.** Any registered citizen who witnesses a violation captures a
   photo/video within the app and submits it with the vehicle number, violation type,
   and location — in under a minute.
2. **Evidence is captured cleanly.** GPS location and timestamp are attached
   automatically, and media is hashed on the server so it can't be tampered with.
3. **Police review & decide.** Officers see submissions in a dashboard, verify the
   evidence, cross-check the vehicle against the RTO registry, and either issue a
   challan or reject the report — **every fine requires a human officer’s approval.**
4. **Offenders get due process.** The vehicle owner is notified, can view the exact
   evidence against them, and can pay online or raise a dispute.

The result: enforcement capacity multiplies with public participation, while accuracy,
fairness, and legal defensibility are preserved.

---

## 👥 Who uses it

| Role | Platform | What they do |
|------|----------|--------------|
| **Reporter (Citizen)** | Mobile web (PWA) | Capture & submit violations, track status, build a trust score. |
| **Police Officer / Reviewer** | Desktop portal | Review evidence, verify, issue challan or reject. |
| **Supervisor / Admin** | Desktop portal | Manage officers & jurisdictions, view analytics, configure the system. |
| **Offender (Vehicle Owner)** | Mobile web | View the challan & evidence, pay online, or raise a dispute. |

---

## 🔄 How it works, end to end

```
Citizen captures violation → Submits with evidence → Officer reviews & verifies
→ Vehicle (RTO) lookup → Challan issued → Offender notified → Pay / Dispute
```

---

## 🧭 Design principles

The platform is built around trust, fairness, and legal defensibility:

- **Human-in-the-loop** — no fine is issued automatically; an officer must approve each one.
- **Evidence integrity** — in-app capture, automatic GPS + timestamp, server-side hashing
  to prevent tampering.
- **Reporter privacy** — the reporter’s identity is always hidden from the offender to
  prevent retaliation.
- **Anti-abuse** — a reporter trust/reputation score, penalties for false reports, and
  duplicate detection to discourage misuse.
- **Due process** — the offender can view the evidence and formally dispute a challan.
- **Safety first** — clear warnings never to capture violations while driving.

---

## ✅ Expected impact

- **Higher compliance** — a real, visible chance of getting caught changes driver behavior.
- **Scalable enforcement** — coverage grows with citizen participation instead of headcount.
- **Data-driven policing** — violation hotspots and trends help authorities target efforts.
- **Safer roads & civic ownership** — the public becomes an active partner in road safety.

---

## ⚖️ Key considerations

- **Legal alignment** — violations, evidence standards, and fine amounts must comply with
  the Motor Vehicles Act, IT Act, and DPDP Act (data protection).
- **Integration with government systems** — vehicle lookup (Vahan/Parivahan), the official
  e-Challan system, and payment gateways.
- **Guardrails against misuse** — the trust and review model is central, not optional, to
  keep the system fair and credible.

---

## 📌 Project status

Pre-development. The current deliverables are the **product requirements** and an
**interactive, clickable set of mock screens** covering all user roles. Application
code and backend are the next phase.
