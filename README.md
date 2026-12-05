# BhumiSathi Office (ভূমিসাথী অফিস)

**Automating land-office paperwork in Bangladesh — Bangla deed reading, automatic rule checks, and a
three-office approval workflow that leaves no room for middlemen.**

Team **ByteMates** · **Aethermind 2026** National Innovation Challenge (BUCC)
Category **2.5 Industry & Enterprise Automation** · UN SDG targets **16.5** (reduce corruption and
bribery), **16.6** (effective, accountable and transparent institutions), supporting **1.4** (equal
rights to ownership and control over land).

> **Round 1 status (5 Dec 2026):** as rule 5.3 requires, this repository contains **only a static
> frontend mockup and documentation**. No backend, database, API or AI code exists here; it will be
> written and committed during the 11–20 December build window.

- **Clickable prototype:** https://tawhid4244.github.io/bhumisathi-aethermind/
- **Licence:** MIT (see `LICENSE`)

---

## The problem

Land is most Bangladeshi families' largest asset, yet almost 80% of civil court cases are land
disputes. One plot's record is split across four surveys (CS, SA, RS, BS), deeds, bainas, mortgages
and mutation files, held in different offices. Land offices still check deeds, ownership shares and
land tax **by hand on paper**: a mutation (namjari) passes the Sub-Registrar, the Union Land Office and
the AC Land office and often takes 45–90 days. Slow, opaque steps are exactly where brokers (dalal)
sell "speed" and where the same land gets sold twice.

## The solution (what the prototype shows)

| Screen | What it shows |
|---|---|
| **Officer desk** | A Bangla deed photo → fields read automatically (deed no., seller, buyer, plot, area) → rule checks against the records (sellable share, land tax, court cases, mortgages) → the officer confirms the in-person check → forwards to the next office |
| **Citizen tracking** | The three offices in a fixed order, each step visible, fixed online fees, a one-tap anonymous complaint |
| **Upazila dashboard** | Cases waiting per office, average days per office, double sales blocked |
| **Sathi** | The citizen's Bangla voice front door (sample conversation) |

All names, plots and numbers in the prototype are fictional.

## Planned architecture (to be built 11–20 December)

- **Frontend:** Next.js + TypeScript + Tailwind, Bangla first, phone first.
- **Backend:** API routes over PostgreSQL; ownership shares in a **share ledger** so a share can be
  sold only once (row-locked transaction); an append-only audit log.
- **AI (beyond a prompt wrapper):** Bangla deed reading with a vision model into a fixed schema, then
  checked by our own rules engine against the records; a tool-calling assistant that answers only from
  our records and cited law sections; Bangla speech-to-text for voice questions.
- **Workflow:** three-office approval engine (Sub-Registrar → Union Land Office → AC Land), each step
  requiring the system's checks to pass and the officer's confirmation.
- **Privacy:** synthetic data only; national ID and phone numbers masked before any AI call.

## Business model

Free for citizens. **Land offices** license the office workflow (B2G); **banks and NGOs** pay per
verified land report when they take land as loan collateral (B2B). Pilot: one upazila.

## AI tools, outside APIs and open-source tools used (disclosure, rule 7.2)

| Tool | Used for |
|---|---|
| **Claude Code (Anthropic)** | Helped write this static prototype, the README and the pitch deck |
| **Google Gemini** | Generated the animated scenes in our pitch video (labelled "AI-generated" in the video); planned in Round 3 for deed reading and speech-to-text |
| **ChatGPT (OpenAI)** | Planning and research |
| **Google Fonts** (Hind Siliguri, IBM Plex Sans) | Typography in the prototype |
| **GitHub Pages** | Hosting the static prototype |

## Prior work (disclosed openly)

The team first explored this idea (as "BhumiSathi", a citizen land-check app) for the International
AI Builders Congress 2026. **No code from that project is in this repository**, and none will be
copied into it: everything here was written for Aethermind from 5 December 2026, and all backend, AI
and database code will be written during the official build window, committed daily by the team.

## Team ByteMates

Undergraduate students, Bangladesh (registered team AM26-0635).
