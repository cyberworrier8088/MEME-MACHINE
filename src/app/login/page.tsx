import Link from "next/link";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/lib/auth";
import { SignInButton } from "@/components/sign-in";

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const session = await getServerSession(authOptions);
  if (session) redirect("/dashboard");
  const { error } = await searchParams;
  const callbackUri = process.env.NEXTAUTH_URL
    ? new URL("/api/auth/callback/hackclub", process.env.NEXTAUTH_URL).toString()
    : null;

  return (
    <main className="auth-shell">
      <Link href="/" className="wordmark"><b>M</b> MEME MACHINE</Link>
      <section className="auth-card">
        <span className="auth-mark">MM / LOGIN</span>
        <p className="section-label">MEMBERS’ WORKBENCH</p>
        <h1>Back to<br /><em>the bit.</em></h1>
        <p>Sign in with your Hack Club account to save a project and follow its review status.</p>
        <SignInButton />
        {error && <p role="alert">Sign-in failed. Please try again.</p>}
        <small>MEME MACHINE is a proposed programme. Sign-in does not mean your project or rewards are approved.</small>
        <details className="auth-help">
          <summary>Having trouble signing in?</summary>
          <p>Hack Club Auth must have this exact callback URL registered:</p>
          {callbackUri
            ? <code>{callbackUri}</code>
            : <p>Set NEXTAUTH_URL to this site’s public origin to generate the callback URL.</p>}
          <p>The scheme, host, port, and path must all match.</p>
        </details>
      </section>
      <Link href="/" className="back-link">← Back to the front page</Link>
    </main>
  );
}
