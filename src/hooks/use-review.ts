import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createReview } from '@/lib/api/review';
import { useAuthStore } from '@/stores/authStore';
import type { CreateReviewRequest, CreateReviewResponse } from '@/types/review';

export function useCreateReview(lodgeId: number) {
  const access = useAuthStore((state) => state.access);
  const queryClient = useQueryClient();

  return useMutation<CreateReviewResponse, Error, CreateReviewRequest>({
    mutationFn: (review) => createReview(lodgeId, review, access),
    onSuccess: () => {
      // Refresh this lodge (new review and rating) and the lists (new average).
      queryClient.invalidateQueries({ queryKey: ['lodge', lodgeId] });
      queryClient.invalidateQueries({ queryKey: ['lodges'] });
    },
  });
}
