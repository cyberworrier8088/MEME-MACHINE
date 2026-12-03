# MEME MACHINE

Full stack programme site: Next.js App Router, TypeScript, PostgreSQL, Prisma, and Hack Club Auth.

See [PROJECT_CONTEXT.md](PROJECT_CONTEXT.md) for the product status, boundaries, and engineering rules.

## Local setup

1. Install Node.js 20.9 or newer and PostgreSQL.
2. Copy `.env.example` to `.env` and set `DATABASE_URL`, `NEXTAUTH_SECRET`, `AUTH_HACKCLUB_ID`, and `AUTH_HACKCLUB_SECRET`.
3. Set `NEXTAUTH_URL` to the origin where the app is running and request `openid profile email verification_status slack_id` from Hack Club Auth.
4. Add organizer identity IDs to `ORGANIZER_IDENTITY_IDS` as a comma-separated list.
5. Run `npm install`, `npm run db:push`, and `npm run dev`.

Create a `NEXTAUTH_SECRET` with `node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"`.

### Hack Club Auth callback

For local development, register this exact callback URL in the Hack Club Auth client:

`http://localhost:3000/api/auth/callback/hackclub`

The callback must match `NEXTAUTH_URL` exactly, including its scheme, host, and port. For a deployed site, replace `http://localhost:3000` with that site's public origin in both places. The app cannot change the callback registered with Hack Club Auth; the login page shows the URL it expects if sign-in is rejected.

Participants can save drafts and submit projects. Organizers can review submitted projects. This preview does not integrate with Ari, Hack Club's Unified Database, funding, rewards, or shipping. Sponsor approval is required before enabling those programme operations.
