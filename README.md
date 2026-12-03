# MEME MACHINE

Full stack programme site: Next.js App Router, TypeScript, PostgreSQL, Prisma, and Hack Club Auth.

## Local setup

1. Install Node.js 20.9 or newer and PostgreSQL.
2. Copy `.env.example` to `.env` and set `DATABASE_URL`, `NEXTAUTH_SECRET`, `AUTH_HACKCLUB_ID`, and `AUTH_HACKCLUB_SECRET`.
3. Register the OAuth callback `http://localhost:3000/api/auth/callback/hackclub` in Hack Club Auth. Request `openid profile email verification_status slack_id`.
4. Add organizer identity IDs to `ORGANIZER_IDENTITY_IDS` as a comma-separated list.
5. Run `npm install`, `npm run db:push`, and `npm run dev`.

Create a `NEXTAUTH_SECRET` with `node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"`.

Participants can save drafts and submit projects. Organizers can review submitted projects. This preview does not integrate with Ari, Hack Club's Unified Database, funding, rewards, or shipping. Sponsor approval is required before enabling those programme operations.
