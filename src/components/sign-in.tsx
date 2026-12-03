"use client";

import { signIn } from "next-auth/react";

export function SignInButton() {
  return <button className="button dark sign-in" onClick={() => signIn("hackclub", { callbackUrl: "/dashboard" })}>Sign in with Hack Club <span>↗</span></button>;
}
