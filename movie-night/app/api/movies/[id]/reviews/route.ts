import type { NextRequest } from "next/server";
import { jsonError, readJson, serverError } from "@/lib/http";
import { createReview, getReviews, parseId } from "@/lib/movies";
import { validateReviewInput } from "@/lib/validate";
import { revalidatePath } from "next/cache";

// GET /api/movies/:id/reviews
export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const id = parseId((await params).id);
  if (id === null) return jsonError(400, "Invalid movie ID");

  try {
    return Response.json(await getReviews(id));
  } catch (err) {
    return serverError(err);
  }
}

// POST /api/movies/:id/reviews
export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const id = parseId((await params).id);
  if (id === null) return jsonError(400, "Invalid movie ID");

  const parsed = await readJson(request);
  if (!parsed.ok) return parsed.response;

  const result = validateReviewInput(parsed.body);
  if (!result.ok) return jsonError(422, "Invalid review", result.fields);

  try {
    const review = await createReview(id, result.data);
    revalidatePath(`/movies/${id}`);
    return Response.json(review, { status: 201 });
  } catch (err) {
    return serverError(err);
  }
}