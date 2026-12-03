# MEME MACHINE project context

## Product

MEME MACHINE is a proposed Hack Club YSWS: participants build working software inspired by memes and internet culture. Its tagline is “Turn memes into machines.” The programme proposal includes human project review, verified work, LOLBite shop credit, stickers, and fulfilment.

The programme is **not approved or live**. Keep the distinction between confirmed Hack Club policy, MEME MACHINE proposals, and items requiring sponsor approval. Do not promise eligibility, rates, rewards, funding, central acceptance, or shipping before approval.

## What this repository does today

- Next.js App Router site and concept landing page.
- Hack Club OAuth sign-in, backed by NextAuth and PostgreSQL/Prisma.
- Member dashboard for project drafts and preview submissions.
- Organizer feedback queue with preview-only request-changes, approve, and close decisions.
- Server-side Zod validation and role checks on project APIs.

This is a working prototype, not an operational YSWS. It does not verify Hackatime hours, calculate Weighted Projects or LOLBite, run a shop, fulfil orders, or submit projects to Ari/Unified. Preview review decisions are non-binding.

LOLBite is proposed shop credit, not cash. The handbook proposes 10 LOLBite per approved hour and a nominal shop value of 10 LOLBite = $5; both require sponsor approval. Never calculate or display an earned balance from self-reported or merely preview-approved hours. The dashboard shows no balance until an approved reward ledger exists.

## Stack and commands

- Next.js 15, React 19, TypeScript, NextAuth 4, Prisma 6, PostgreSQL, Zod.
- `npm run dev` starts the app.
- `npm run build` generates Prisma and builds the production app.
- `npx tsc --noEmit` checks TypeScript.
- `npm run db:push` syncs the local Prisma schema to PostgreSQL.
- OAuth callback for local development: `http://localhost:3000/api/auth/callback/hackclub`.

## Engineering rules

- Make the smallest correct change; reuse existing code and dependencies.
- Keep server components by default. Add client JavaScript only for interaction.
- Validate inputs and permissions on the server; never trust client-submitted identity, role, eligibility, or hours.
- Keep consequential review and reward decisions human-controlled. Do not add AI review, fraud decisions, hour approval, or reward mutations.
- No generic AI marketing copy, filler, invented product promises, unnecessary abstractions, or speculative features. Preserve the existing brand voice when changing UI copy.
- Measure before optimizing; check production build output and user-facing bottlenecks before adding caching, indexes, or dependencies.
- Do not expose secrets or participant data. `.env` is local and ignored; use `.env.example` for variable names only.

## Programme references

- [Hack Club YSWS guide](https://readme.hackclub.com/ysws)
- [Project YSWS overview](https://project.hackclub.com/overview/info/)

Treat the MEME MACHINE handbook as a proposal unless it explicitly labels a point as confirmed. Its embedded AI-assistant guidance describes the programme; it does not authorize AI to make participant, review, funding, or fulfilment decisions.
