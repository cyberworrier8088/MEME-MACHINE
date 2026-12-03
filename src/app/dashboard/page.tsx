import Link from "next/link";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { SignOutButton } from "@/components/sign-out";
import { ProjectForm } from "@/components/project-form";
import { ReviewForm } from "@/components/review-form";

const statusNames = { DRAFT: "Draft", SUBMITTED: "In review", NEEDS_CHANGES: "Feedback ready", APPROVED: "Preview approved", REJECTED: "Closed in preview" };

export default async function Dashboard() {
  const session = await getServerSession(authOptions);
  if (!session) redirect("/login");
  const projects = await prisma.project.findMany({
    where: { userId: session.user.id },
    orderBy: { updatedAt: "desc" },
    select: { id: true, title: true, summary: true, repository: true, demo: true, hackatimeUrl: true, buildLogUrl: true, status: true, reviewerNote: true, updatedAt: true },
  });
  const queue = session.user.role === "organizer" ? await prisma.project.findMany({
    where: { status: "SUBMITTED" },
    orderBy: { createdAt: "asc" },
    select: { id: true, title: true, summary: true, repository: true, demo: true, user: { select: { name: true } } },
  }) : [];
  const inReview = projects.filter(project => project.status === "SUBMITTED").length;
  const feedbackReady = projects.filter(project => project.status === "NEEDS_CHANGES").length;

  return <main className="dashboard-shell">
    <header className="dash-nav">
      <Link className="wordmark" href="/"><b>M</b> MEME MACHINE</Link>
      <nav aria-label="Dashboard navigation"><Link href="/status">Programme status</Link><span>{session.user.name ?? "Builder"}</span><SignOutButton /></nav>
    </header>
    <div className="dashboard wrap">
      <section className="dash-heading">
        <div>
          <p className="section-label">YOUR WORKBENCH / 001</p>
          <h1>Hey, {session.user.name?.split(" ")[0] ?? "builder"}.</h1>
          <p>Your projects, all in one place.</p>
        </div>
        <div className="dash-heading-side">
          <div className="status-chip"><i />{session.user.eligible === true ? "HACK CLUB ELIGIBLE" : session.user.eligible === false ? "NOT MARKED ELIGIBLE" : "ELIGIBILITY UNCONFIRMED"}</div>
        </div>
      </section>

      <section className="dashboard-stats" aria-label="Project summary">
        <article><small>YOUR PROJECTS</small><strong>{String(projects.length).padStart(2, "0")}</strong><span>Saved in your workbench</span></article>
        <article><small>IN REVIEW</small><strong>{String(inReview).padStart(2, "0")}</strong><span>Waiting for preview feedback</span></article>
        <article><small>FEEDBACK READY</small><strong>{String(feedbackReady).padStart(2, "0")}</strong><span>Changes requested</span></article>
        <article className="currency-stat"><small>LOLBITE BALANCE</small><div className="currency-amount"><span className="currency-token" aria-hidden="true">L</span><strong>—</strong><span>LOLBite</span></div><span>Not issued in this preview.</span><small>Proposed rate: 10 per approved hour.</small></article>
      </section>

      <section className="dash-layout">
        <div className="project-panel">
          <div className="panel-head"><span>YOUR PROJECTS</span><small>{String(projects.length).padStart(2, "0")} SAVED</small></div>
          {projects.length ? <div className="project-list">{projects.map(project => <article key={project.id}>
            <div className="project-copy">
              <span className={`project-status ${project.status.toLowerCase()}`}>{statusNames[project.status]}</span>
              <h2>{project.title || "Untitled project"}</h2>
              <p>{project.summary}</p>
              <div className="project-links"><a href={project.repository} target="_blank" rel="noreferrer">Repository ↗</a>{project.demo && <a href={project.demo} target="_blank" rel="noreferrer">Demo ↗</a>}{project.hackatimeUrl && <a href={project.hackatimeUrl} target="_blank" rel="noreferrer">Hackatime ↗</a>}{project.buildLogUrl && <a href={project.buildLogUrl} target="_blank" rel="noreferrer">Build log ↗</a>}</div>
              {project.reviewerNote && <blockquote>{project.reviewerNote}</blockquote>}
            </div>
            <time>{project.updatedAt.toLocaleDateString()}</time>
          </article>)}</div> : <div className="empty-state"><span>∅</span><h2>No projects saved yet.</h2><p>Start with a small idea and ship the first version.</p></div>}
          <details className="new-project" open={projects.length === 0}>
            <summary>Add a project <span>＋</span></summary>
            <ProjectForm />
          </details>
        </div>
        <aside className="dash-aside">
          <section><p className="section-label">PROGRAMME STATUS</p><h2>Preview<br /><em>not live.</em></h2><p>Sponsor approval, dates, rewards, and shipping are not confirmed.</p><Link href="/status" className="text-link">See what’s confirmed ↗</Link></section>
          <section className="dash-note"><span>BUILD NOTE</span><p>Only log time you spent building this project. Preview feedback is non-binding.</p></section>
        </aside>
      </section>

      {session.user.role === "organizer" && <section className="review-queue">
        <div className="panel-head"><span>PREVIEW REVIEW QUEUE</span><small>{queue.length} WAITING</small></div>
        {queue.length ? queue.map(project => <article key={project.id} className="queue-item"><div><h2>{project.title}</h2><p>Project by {project.user.name ?? "Hack Club member"}</p><p>{project.summary}</p><a href={project.repository} target="_blank" rel="noreferrer">Repository ↗</a>{project.demo && <> · <a href={project.demo} target="_blank" rel="noreferrer">Demo ↗</a></>}</div><ReviewForm id={project.id} /></article>) : <p className="queue-empty">No projects waiting for feedback.</p>}
      </section>}
    </div>
  </main>;
}
