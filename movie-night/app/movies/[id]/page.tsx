
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getMovie,
  getMovies,
  getReviews,
  parseId,
} from "@/lib/movies";
import { ShortlistButton } from "@/components/shortlist-button";
import { VoteButton } from "@/components/vote-button";
import { ReviewForm } from "@/components/review-form";
import { DeleteReviewButton } from "@/components/delete-review-button";

// Only ids returned by generateStaticParams exist: any other is 404
export const dynamicParams = false;

// SSG: runs at build time, one HTML page per movie
export async function generateStaticParams() {
  const movies = await getMovies();

  return movies.map((movie) => ({
    id: String(movie.id),
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const id = parseId((await params).id);
  const movie = id === null ? undefined : await getMovie(id);

  if (!movie) return {};
  return { title: movie.title };
}

export default async function MoviePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const id = parseId((await params).id);
  const movie = id === null ? undefined : await getMovie(id);

  if (!movie) notFound();

  const reviews = await getReviews(movie.id);

  return (
    <main className="mx-auto w-full max-w-2xl p-8">
      <h1 className="text-3xl font-bold">{movie.title}</h1>

      <p className="mt-2">
        {movie.year} · {movie.genre} · {movie.minutes} min
      </p>

      <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
        Rendered at {new Date().toISOString()}
      </p>

      <ShortlistButton movieTitle={movie.title} />

      <Link href="/movies" className="mt-6 inline-block underline">
        Back to all movies
      </Link>

      <VoteButton movieId={movie.id} />

      <section className="mt-8 border-t pt-6">
        <h2 className="text-2xl font-bold">Reviews</h2>

        {reviews.length === 0 ? (
          <p className="mt-4 text-zinc-500">No reviews yet.</p>
        ) : (
          <div className="mt-4 space-y-4">
            {reviews.map((review) => (
              <article key={review.id} className="rounded border p-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold">{review.author}</h3>
                  <span>{review.rating}/5</span>
                </div>

                <p className="mt-2">{review.text}</p>

                <p className="mt-2 text-xs text-zinc-500">
                  {new Date(review.createdAt).toLocaleString()}
                </p>

                <DeleteReviewButton
                  movieId={movie.id}
                  reviewId={review.id}
                />
              </article>
            ))}
          </div>
        )}

        <ReviewForm movieId={movie.id} />
      </section>
    </main>
  );
}
