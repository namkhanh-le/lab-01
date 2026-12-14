"use client";

import { useState } from "react";

export function VoteButton({ movieId }: { movieId: number }) {
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  async function vote() {
    setPending(true);
    setMessage(null);

    try {
      const res = await fetch("/api/votes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ movieId }),
      });

      const body = await res.json();
      setMessage(res.status === 201 ? `Thanks! ${body.count} votes now.` : body.error);
    } catch {
      setMessage("Network error: try again.");
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="mt-4">
      <button
        onClick={vote}
        disabled={pending}
        className="rounded bg-blue-600 px-4 py-2 text-white disabled:opacity-50"
      >
        {pending ? "Voting..." : "Vote for this movie"}
      </button>
      {message && <p className="mt-2 text-sm">{message}</p>}
    </div>
  );
}