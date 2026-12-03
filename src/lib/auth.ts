import { PrismaAdapter } from "@auth/prisma-adapter";
import type { Adapter, AdapterAccount } from "next-auth/adapters";
import type { NextAuthOptions } from "next-auth";
import { prisma } from "@/lib/prisma";

const organizerIdentities = new Set(
  (process.env.ORGANIZER_IDENTITY_IDS ?? "")
    .split(",")
    .map((identity) => identity.trim())
    .filter(Boolean),
);

const baseAdapter = PrismaAdapter(prisma);
const adapter: Adapter = {
  ...baseAdapter,
  async linkAccount(account: AdapterAccount) {
    const { access_token, refresh_token, id_token, token_type, created_at, ...safeAccount } = account as AdapterAccount & { created_at?: number };
    if (!baseAdapter.linkAccount) return null;
    return baseAdapter.linkAccount(safeAccount);
  },
};

export const authOptions: NextAuthOptions = {
  adapter,
  session: { strategy: "database" },
  providers: [
    {
      id: "hackclub",
      name: "Hack Club",
      type: "oauth",
      wellKnown: "https://auth.hackclub.com/.well-known/openid-configuration",
      authorization: {
        params: { scope: "openid profile email verification_status slack_id" },
      },
      idToken: true,
      checks: ["pkce", "state"],
      clientId: process.env.AUTH_HACKCLUB_ID,
      clientSecret: process.env.AUTH_HACKCLUB_SECRET,
      profile(profile) {
        return {
          id: profile.sub,
          name: profile.name ?? [profile.given_name, profile.family_name].filter(Boolean).join(" "),
          email: profile.email,
          image: profile.picture,
        };
      },
    },
  ],
  callbacks: {
    async signIn({ user, account }) {
      if (account?.provider !== "hackclub" || !account.access_token || !user.id) return false;
      return true;
    },
    async session({ session, user }) {
      if (session.user) {
        session.user.id = user.id;
        const member = await prisma.user.findUnique({
          where: { id: user.id },
          select: { identityId: true, eligible: true, verification: true, birthday: true },
        });
        session.user.role = organizerIdentities.has(member?.identityId ?? "") ? "organizer" : "participant";
        session.user.eligible = member?.eligible ?? null;
        session.user.verification = member?.verification ?? null;
        session.user.age = member?.birthday ? Math.floor((Date.now() - member.birthday.getTime()) / 31557600000) : null;
      }
      return session;
    },
  },
  events: {
    async signIn({ user, account }) {
      if (account?.provider !== "hackclub" || !account.access_token || !user.id) return;
      const response = await fetch("https://auth.hackclub.com/api/v1/me", {
        headers: { Authorization: `Bearer ${account.access_token}` },
        cache: "no-store",
      });
      if (!response.ok) return;
      const result = (await response.json()) as {
        identity?: { id?: string; slack_id?: string; verification_status?: string; ysws_eligible?: boolean; first_name?: string; last_name?: string; primary_email?: string; birthday?: string };
      };
      const identity = result.identity;
      if (!identity?.id) return;
      await prisma.user.update({
        where: { id: user.id },
        data: {
          identityId: identity.id,
          slackId: identity.slack_id,
          verification: identity.verification_status,
          eligible: identity.ysws_eligible,
          birthday: identity.birthday ? new Date(identity.birthday) : null,
          name: [identity.first_name, identity.last_name].filter(Boolean).join(" ") || user.name,
          email: identity.primary_email || user.email,
        },
      });
    },
  },
  pages: { signIn: "/login", error: "/login" },
};
