"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export function ReviewForm({ id }: { id: string }) {
  const router = useRouter();
  const [note, setNote] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  async function sendFeedback() {
    setBusy(true);
    setError("");
    const response = await fetch(`/api/projects/${id}`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ reviewerNote: note }) });
    const result = await response.json();
    setBusy(false);
    if (!response.ok) return setError(result.error ?? "Review action failed.");
    router.refresh();
  }
  return <div className="review-form"><textarea value={note} onChange={event => setNote(event.target.value)} placeholder="A short, useful note is required…" maxLength={1000}/><div><button disabled={busy} onClick={() => void sendFeedback()}>Send feedback</button></div>{error && <small>{error}</small>}</div>;
}
