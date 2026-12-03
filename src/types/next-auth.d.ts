import "next-auth";

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      role: "organizer" | "participant";
      eligible: boolean | null;
      verification: string | null;
      age: number | null;
    } & NonNullable<DefaultSession["user"]>;
  }
}
