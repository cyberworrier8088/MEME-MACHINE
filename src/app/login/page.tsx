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
      <header className="site-top auth-wrap"><Link className="site-brand" href="/">MEME MACHINE</Link><span>MEMBER ACCESS / 01</span></header>
      <div className="auth-layout auth-wrap">
        <section className="auth-intro"><p className="auth-mark">THE MEMBER WORKBENCH</p><h1>Make the bit<br /><em>real.</em></h1><p>Sign in with your Hack Club account to save a project and follow its preview status.</p><Link href="/" className="auth-back">← Back to MEME MACHINE</Link></section>
        <section className="auth-card">
        <p className="auth-kicker">HACK CLUB ACCOUNT</p>
        <SignInButton />
        {error && <p className="auth-error" role="alert">Sign-in failed. Please try again.</p>}
        <small>MEME MACHINE is a proposal. Signing in does not approve a project or promise a reward.</small>
        <details className="auth-help">
          <summary>Having trouble signing in?</summary>
          <p>Hack Club Auth must have this exact callback URL registered:</p>
          {callbackUri
            ? <code>{callbackUri}</code>
            : <p>Set NEXTAUTH_URL to this site’s public origin to generate the callback URL.</p>}
          <p>The scheme, host, port, and path must all match.</p>
        </details>
      </section>
      </div>
    </main>
  );
}
