import Link from "next/link";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/lib/auth";
import { SignInButton } from "@/components/sign-in";

export default async function LoginPage() {
  const session = await getServerSession(authOptions);
  if (session) redirect("/dashboard");
  return <main className="auth-shell"><Link href="/" className="wordmark"><b>M</b> MEME MACHINE</Link><section className="auth-card"><span className="auth-mark">MM / LOGIN</span><p className="section-label">MEMBERS’ WORKBENCH</p><h1>Back to<br /><em>the bit.</em></h1><p>Sign in with your Hack Club account to save a project and follow its review status.</p><SignInButton /><small>MEME MACHINE is a proposed programme. Sign-in does not mean your project or rewards are approved.</small></section><Link href="/" className="back-link">← Back to the front page</Link></main>;
}
