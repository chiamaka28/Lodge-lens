import type { CreateReviewRequest, CreateReviewResponse } from '@/types/review';

export async function createReview(
  lodgeId: number,
  review: CreateReviewRequest,
  access: string | null,
): Promise<CreateReviewResponse> {
  const backendUrl = import.meta.env.VITE_BACKEND_URL;

  const response = await fetch(`${backendUrl}/api/lodges/${lodgeId}/reviews`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${access}`,
    },
    body: JSON.stringify(review),
  });

  if (!response.ok) {
    // Keep the server's message, e.g. "You have already reviewed this lodge".
    const error = await response.json().catch(() => null);
    throw new Error(error?.message ?? 'Failed to submit review');
  }

  const data: CreateReviewResponse = await response.json();
  return data;
}
