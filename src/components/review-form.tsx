"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export function ReviewForm({ id }: { id: string }) {
  const router = useRouter();
  const [decision, setDecision] = useState<"NEEDS_CHANGES" | "APPROVED" | "REJECTED">("NEEDS_CHANGES");
  const [note, setNote] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  async function sendFeedback() {
    setBusy(true);
    setError("");
    const response = await fetch(`/api/projects/${id}`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ status: decision, reviewerNote: note }) });
    const result = await response.json();
    setBusy(false);
    if (!response.ok) return setError(result.error ?? "Review action failed.");
    router.refresh();
  }
  return <div className="review-form"><select aria-label="Preview review decision" value={decision} onChange={event => setDecision(event.target.value as typeof decision)}><option value="NEEDS_CHANGES">Request changes</option><option value="APPROVED">Approve in preview</option><option value="REJECTED">Close in preview</option></select><textarea aria-label="Reviewer note" value={note} onChange={event => setNote(event.target.value)} placeholder="Add a useful note (at least 5 characters)…" maxLength={1000}/><div><button disabled={busy || note.trim().length < 5} onClick={() => void sendFeedback()}>Save preview decision</button></div>{error && <small role="alert">{error}</small>}</div>;
}
