import type { LodgeReview } from '@/types/lodge';

export interface CreateReviewRequest {
  rating: number;
  body?: string;
}

export interface CreateReviewResponse {
  success: boolean;
  message: string;
  data: LodgeReview;
}
