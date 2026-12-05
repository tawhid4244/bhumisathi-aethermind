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
| **Plot check** | Type a plot number (Bangla or English digits) → traffic-light verdict, share ledger bar, rule checks, title chain across the CS/SA/RS/BS surveys, the law section, read-aloud in Bangla |
| **Officer desk** | Three office tabs with case queues. Sub-Registrar: a deed is scanned → fields read with confidence → rule checks → the officer ticks the in-person check → approve and forward. A deed that sells more than the seller owns is **blocked** and returned |
| **Citizen tracking** | The three offices in a fixed order (updates as the officer approves), event timeline, fixed online fees (৳1,170), one-tap anonymous complaint |
| **Upazila dashboard** | Cases per office, double sales blocked, completions, complaints; average days per office; union filter; live activity feed; overdue cases with a reminder button |
| **Sathi** | Bangla chat with voice button: confirms the plot number back ("did you say 145?") before answering; fees, application status, what to do if asked for a bribe |

The prototype runs entirely in the browser on fixed sample data (progress is kept in `localStorage`;
"↺ শুরু থেকে দেখুন" in the footer resets it). All names, plots and numbers in the prototype are fictional.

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
| **Web Speech API** (built into the browser) | Read-aloud of answers in the prototype |

## Prior work (disclosed openly)

The team first explored this idea (as "BhumiSathi", a citizen land-check app) for the International
AI Builders Congress 2026. **No code from that project is in this repository**, and none will be
copied into it: everything here was written for Aethermind from 5 December 2026, and all backend, AI
and database code will be written during the official build window, committed daily by the team.

## Team ByteMates

Undergraduate students, Bangladesh (registered team AM26-0635).
