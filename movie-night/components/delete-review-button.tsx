"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export function DeleteReviewButton({
  movieId,
  reviewId,
}: {
  movieId: number;
  reviewId: number;
}) {
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState("");

  async function deleteReview() {
    if (!confirm("Are you sure you want to delete this review?")) return;

    setPending(true);
    setMessage("");

    try {
      const response = await fetch(
        `/api/movies/${movieId}/reviews/${reviewId}`,
        { method: "DELETE" },
      );

      if (!response.ok) {
        const body = await response.json();
        setMessage(body.error ?? "Could not delete review.");
        return;
      }

      router.refresh();
    } catch {
      setMessage("Network error. Please try again.");
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="mt-2">
      <button
        type="button"
        onClick={deleteReview}
        disabled={pending}
        className="rounded border border-red-500 px-3 py-1 text-sm text-red-600 disabled:opacity-50"
      >
        {pending ? "Deleting..." : "Delete review"}
      </button>

      {message && <p className="mt-1 text-sm">{message}</p>}
    </div>
  );
}