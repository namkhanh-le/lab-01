"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export function ReviewForm({ movieId }: { movieId: number }) {
  const router = useRouter();
  const [author, setAuthor] = useState("");
  const [rating, setRating] = useState("5");
  const [reviewText, setReviewText] = useState("");
  const [message, setMessage] = useState("");
  const [pending, setPending] = useState(false);

  async function submitReview(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setMessage("");

    try {
      const response = await fetch(`/api/movies/${movieId}/reviews`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          author,
          rating: Number(rating),
          text: reviewText,
        }),
      });

      const body = await response.json();

      if (!response.ok) {
        setMessage(body.error ?? "Could not submit review.");
        return;
      }

      setAuthor("");
      setRating("5");
      setReviewText("");
      setMessage("Review submitted!");
      router.refresh();
    } catch {
      setMessage("Network error. Please try again.");
    } finally {
      setPending(false);
    }
  }

  return (
    <form onSubmit={submitReview} className="mt-6 space-y-3">
      <h2 className="text-xl font-semibold">Write a review</h2>

      <input
        value={author}
        onChange={(event) => setAuthor(event.target.value)}
        placeholder="Your name"
        required
        minLength={2}
        maxLength={40}
        className="w-full rounded border p-2"
      />

      <select
        value={rating}
        onChange={(event) => setRating(event.target.value)}
        className="rounded border p-2"
      >
        {[5, 4, 3, 2, 1].map((value) => (
          <option key={value} value={value}>
            {value} / 5
          </option>
        ))}
      </select>

      <textarea
        value={reviewText}
        onChange={(event) => setReviewText(event.target.value)}
        placeholder="Write your review (10–500 characters)"
        required
        minLength={10}
        maxLength={500}
        rows={4}
        className="w-full rounded border p-2"
      />

      <button
        type="submit"
        disabled={pending}
        className="rounded bg-blue-600 px-4 py-2 text-white disabled:opacity-50"
      >
        {pending ? "Submitting..." : "Submit review"}
      </button>

      {message && <p className="text-sm">{message}</p>}
    </form>
  );
}