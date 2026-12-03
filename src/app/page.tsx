import Link from "next/link";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

const ideas = [
  ["01", "A searchable meme archive", "Make the joke easy to find again."],
  ["02", "A game for the group chat", "Turn a running bit into something playable."],
  ["03", "A browser tool with one job", "Fix a small, familiar internet annoyance."],
];

export default async function Home() {
  const session = await getServerSession(authOptions);
  const memberHref = session ? "/dashboard" : "/login";

  return <div className="home-page">
    <header className="home-nav home-wrap">
      <Link className="home-brand" href="/">MEME MACHINE<span>INDEPENDENT PROGRAMME PROPOSAL</span></Link>
      <nav aria-label="Main navigation"><a href="#how">How it works</a><a href="#ideas">Project ideas</a><Link href="/status">Programme status</Link></nav>
      <Link className="home-nav-cta" href={memberHref}>{session ? "Open dashboard" : "Member sign in"}<span>↗</span></Link>
    </header>

    <main>
      <section className="home-hero home-wrap">
        <div className="home-hero-copy">
          <p className="home-kicker"><i/> A PROPOSED YOU SHIP, WE SHIP PROGRAMME</p>
          <h1>A meme is<br/>a <em>starting point.</em></h1>
          <p className="home-lede">Build an original, working software project around a joke, format, or corner of internet culture.</p>
          <div className="home-actions"><Link className="home-button" href="#how">See how it works <span>↓</span></Link><Link className="home-text-link" href={memberHref}>{session ? "Your projects" : "Sign in"} ↗</Link></div>
        </div>
        <div className="home-route" aria-label="The programme in three steps">
          <p className="home-route-label">THE SHORT VERSION <span>01—03</span></p>
          <div><small>01 / FIND IT</small><h2>Pick a bit.</h2><p>Start with something from internet culture.</p></div>
          <div><small>02 / BUILD IT</small><h2>Make it work.</h2><p>Ship a small, original software project.</p></div>
          <div><small>03 / SHOW IT</small><h2>Share the proof.</h2><p>Bring a repo, a demo, and your build notes.</p></div>
        </div>
      </section>

      <section className="home-principle" id="how"><div className="home-wrap home-principle-inner">
        <p className="home-kicker">01 / THE POINT</p><h2>Not another meme page.<br/><span>A meme with a commit history.</span></h2>
        <p>MEME MACHINE is a proposal for a YSWS. The idea is simple: make internet culture into software someone can actually use, play, or break.</p>
      </div></section>

      <section className="home-ideas home-wrap" id="ideas">
        <div className="home-section-heading"><div><p className="home-kicker">02 / A FEW PLACES TO START</p><h2>Make the bit<br/>do something.</h2></div><p>These are prompts, not a checklist. Pick a small idea you care about and make it yours.</p></div>
        <div className="home-idea-list">{ideas.map(([number, title, detail]) => <article key={number}><span>{number}</span><h3>{title}</h3><p>{detail}</p><b aria-hidden="true">↗</b></article>)}</div>
      </section>

      <section className="home-status"><div className="home-wrap home-status-inner">
        <div><p className="home-kicker">PROGRAMME STATUS <span>NOT OPEN</span></p><h2>The proposal is still<br/>waiting on approval.</h2></div>
        <div><p>Rewards, eligibility, budget, review rules, and shipping are not confirmed. Sign-in only verifies your Hack Club account; it does not approve a project or promise a reward.</p><Link href="/status">Read what’s confirmed <span>↗</span></Link></div>
      </div></section>
    </main>

    <footer className="home-footer home-wrap"><Link className="home-brand" href="/">MEME MACHINE<span>TURN MEMES INTO MACHINES</span></Link><p>Independent programme proposal · Not an official Hack Club programme</p></footer>
  </div>;
}
