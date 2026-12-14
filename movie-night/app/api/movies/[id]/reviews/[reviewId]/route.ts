import type { NextRequest } from "next/server";
import { jsonError, readJson, serverError } from "@/lib/http";
import {
  deleteReview,
  parseId,
  updateReview,
} from "@/lib/movies";
import { validateReviewInput } from "@/lib/validate";
import { revalidatePath } from "next/cache";

// PUT /api/movies/:id/reviews/:reviewId
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string; reviewId: string }> },
) {
  const { id: rawId, reviewId: rawReviewId } = await params;
  const movieId = parseId(rawId);
  const reviewId = parseId(rawReviewId);

  if (movieId === null || reviewId === null) {
    return jsonError(400, "Invalid movie or review ID");
  }

  const parsed = await readJson(request);
  if (!parsed.ok) return parsed.response;

  const result = validateReviewInput(parsed.body);
  if (!result.ok) return jsonError(422, "Invalid review", result.fields);

  try {
    const review = await updateReview(movieId, reviewId, result.data);
    if (!review) return jsonError(404, "Review not found");
    revalidatePath(`/movies/${movieId}`);
    return Response.json(review);
  } catch (err) {
    return serverError(err);
  }
}

// DELETE /api/movies/:id/reviews/:reviewId
export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string; reviewId: string }> },
) {
  const { id: rawId, reviewId: rawReviewId } = await params;
  const movieId = parseId(rawId);
  const reviewId = parseId(rawReviewId);

  if (movieId === null || reviewId === null) {
    return jsonError(400, "Invalid movie or review ID");
  }

  try {
    const deleted = await deleteReview(movieId, reviewId);
    if (!deleted) return jsonError(404, "Review not found");
    revalidatePath(`/movies/${movieId}`);
    return new Response(null, { status: 204 });
  } catch (err) {
    return serverError(err);
  }
}