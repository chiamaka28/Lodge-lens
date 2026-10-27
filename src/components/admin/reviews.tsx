import * as React from 'react';
import { Trash2 } from 'lucide-react';
import { toast } from 'sonner';

import { PageShell } from '@/components/dashboard/page-shell';
import { CARD, DISPLAY_FONT } from '@/components/dashboard/shared';
import { useAdminReviews, useDeleteReview } from '@/hooks/use-admin';
import { useAdminStore } from '@/stores/adminStores';
import type { AdminReview, LodgeStatus } from '@/types/admin';
import { ACT_DANGER, ACT_VIEW, Badge, ErrorBlock, LoadingBlock } from './shared';

const LODGE_BADGE: Record<
  LodgeStatus,
  { tone: 'green' | 'yellow' | 'red' | 'gray'; label: string }
> = {
  APPROVED: { tone: 'green', label: 'Active' },
  PENDING: { tone: 'yellow', label: 'Pending' },
  SUSPENDED: { tone: 'gray', label: 'Suspended' },
  REJECTED: { tone: 'red', label: 'Rejected' },
};

function formatMonthYear(value: string) {
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? ''
    : date.toLocaleDateString('en-NG', { month: 'long', year: 'numeric' });
}

function Stars({ value }: { value: number }) {
  return (
    <span aria-label={`${value} out of 5 stars`} className="shrink-0 text-sm">
      {[1, 2, 3, 4, 5].map((n) => (
        <span key={n} style={{ color: n <= value ? '#f5c842' : '#e8e2d9' }}>
          ★
        </span>
      ))}
    </span>
  );
}

export default function Reviews() {
  const [page, setPage] = React.useState(1);
  const { isLoading, isFetching, isError, error, refetch, isPlaceholderData } =
    useAdminReviews(page);
  const reviews = useAdminStore((s) => s.reviews);
  const hasMore = useAdminStore((s) => s.reviewsHasMore);
  const { mutate: removeReview, isPending, variables } = useDeleteReview();

  // If the last review on a later page was removed, step back a page.
  React.useEffect(() => {
    if (!isFetching && !isError && reviews.length === 0 && page > 1) {
      setPage((p) => p - 1);
    }
  }, [isFetching, isError, reviews.length, page]);

  const remove = (review: AdminReview) => {
    if (!review.lodge) return;

    removeReview(
      { lodgeId: review.lodge.id, reviewId: review.id },
      {
        onSuccess: () => toast.success('Review removed'),
        onError: (err) => toast.error(err.message),
      },
    );
  };

  return (
    <PageShell headerTitle="Reviews" narrow>
      <h1 className={`${DISPLAY_FONT} text-2xl font-bold text-black sm:text-3xl`}>Reviews</h1>
      <p className="mt-1 text-sm text-gray-600">
        Moderate student reviews. You cannot edit review content.
      </p>

      {isLoading && reviews.length === 0 && <LoadingBlock />}
      {isError && <ErrorBlock message={error.message} onRetry={() => refetch()} />}

      {!isLoading && !isError && reviews.length === 0 && page === 1 && (
        <p className={`${CARD} mt-6 p-8 text-center text-sm text-gray-600`}>No reviews yet.</p>
      )}

      {reviews.length > 0 && (
        <ul
          className={`mt-6 flex flex-col gap-4 ${isPlaceholderData ? 'opacity-60 transition-opacity' : ''}`}
        >
          {reviews.map((r) => {
            const busy = isPending && variables?.reviewId === r.id;
            const lodgeBadge = r.lodge ? LODGE_BADGE[r.lodge.status] : null;

            return (
              <li key={r.id} className={`${CARD} p-4 sm:p-5`}>
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="flex flex-wrap items-center gap-2 text-sm font-bold text-black">
                      {r.lodge?.name ?? 'Deleted lodge'}
                      {lodgeBadge && <Badge tone={lodgeBadge.tone}>{lodgeBadge.label}</Badge>}
                    </p>
                    <p className="mt-0.5 text-xs text-gray-600">
                      {r.student
                        ? `${r.student.firstname} ${r.student.lastname}`
                        : 'Unknown student'}
                      {' · '}
                      {formatMonthYear(r.createdAt)}
                    </p>
                  </div>
                  <Stars value={r.rating} />
                </div>

                <p className="mt-3 rounded-xl bg-off-white px-4 py-3 text-sm text-gray-800">
                  {r.body ? (
                    `“${r.body}”`
                  ) : (
                    <span className="italic text-gray-500">No written review</span>
                  )}
                </p>

                <div className="mt-3">
                  <button
                    type="button"
                    disabled={busy || !r.lodge}
                    className={ACT_DANGER}
                    onClick={() => remove(r)}
                  >
                    <Trash2 className="size-3.5" />
                    {busy ? 'Removing...' : 'Remove Review'}
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      )}

      {(page > 1 || hasMore) && (
        <div className="mt-5 flex items-center justify-between gap-3">
          <p className="text-xs text-gray-600">Page {page}</p>
          <div className="flex gap-2">
            <button
              type="button"
              className={ACT_VIEW}
              disabled={page === 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
            >
              Previous
            </button>
            <button
              type="button"
              className={ACT_VIEW}
              disabled={!hasMore}
              onClick={() => setPage((p) => p + 1)}
            >
              Next
            </button>
          </div>
        </div>
      )}
    </PageShell>
  );
}
