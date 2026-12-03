"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";

export function ProjectForm() {
  const router = useRouter();
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  async function save(formElement: HTMLFormElement, submit: boolean) {
    setBusy(true);
    setMessage("");
    const form = new FormData(formElement);
    const response = await fetch("/api/projects", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ title: form.get("title"), summary: form.get("summary"), repository: form.get("repository"), demo: form.get("demo"), hackatimeUrl: form.get("hackatimeUrl"), buildLogUrl: form.get("buildLogUrl"), hours: form.get("hours"), submit }) });
    const result = await response.json();
    setBusy(false);
    if (!response.ok) return setMessage(result.error ?? "Could not save the project.");
    router.refresh();
    if (submit) setMessage("Saved to the MEME MACHINE preview review queue. This is not an official programme submission.");
    else { setMessage("Draft saved."); formElement.reset(); }
  }
  return <form className="project-form" onSubmit={event => { event.preventDefault(); const form = event.currentTarget; if (form.reportValidity()) void save(form, true); }}><div className="form-heading"><span>ADD A PROJECT</span><small>LOCAL PREVIEW ONLY</small></div><label>Project name<input name="title" minLength={3} maxLength={80} required placeholder="e.g. The lore archive" /></label><label>What does it do?<textarea name="summary" minLength={20} maxLength={500} required placeholder="The useful, playable, delightfully weird part…" /></label><div className="form-row"><label>GitHub repository<input name="repository" type="url" required placeholder="https://github.com/you/project" /></label><label>Live demo <span>optional</span><input name="demo" type="url" placeholder="https://" /></label></div><div className="form-row"><label>Hackatime project <span>link to your tracked project</span><input name="hackatimeUrl" type="url" placeholder="https://hackatime.hackclub.com/..." /></label><label>Build log <span>optional · commits, notes, screenshots</span><input name="buildLogUrl" type="url" placeholder="https://" /></label></div><label>Build hours <span>optional · your estimate, reviewed by a human</span><input name="hours" type="number" min="1" max="500" placeholder="e.g. 12" /></label><div className="form-actions"><button type="button" className="button outline" disabled={busy} onClick={event => { const form = event.currentTarget.form; if (form) void save(form, false); }}>Save draft</button><button type="submit" className="button dark" disabled={busy}>Submit for preview feedback <span>↗</span></button></div>{message && <p className="form-message" aria-live="polite">{message}</p>}</form>;
}
