import { useState } from 'react';
import { Link } from '@tanstack/react-router';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Field, FieldError, FieldLabel } from '@/components/ui/field';
import { useCreateReview } from '@/hooks/use-review';
import { useAuthStore } from '@/stores/authStore';
import type { LodgeReview } from '@/types/lodge';

const ReviewSchema = z.object({
  rating: z.number().min(1, 'Please choose a rating').max(5),
  body: z
    .string()
    .trim()
    .min(1, 'Please write a review')
    .max(1000, 'Reviews can be at most 1,000 characters'),
});

type ReviewForm = z.infer<typeof ReviewSchema>;

interface LodgeReviewsProps {
  lodgeId: number;
  ratingAvg: number;
  ratingCount: number;
  reviews: LodgeReview[];
  onWriteReview: () => void;
  autoOpenReview: boolean;
}

function getInitials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');
}

function formatMonthYear(value: string): string {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return '';
  }

  return date.toLocaleDateString('en-NG', { month: 'long', year: 'numeric' });
}

function Stars({ value, className = 'text-sm' }: { value: number; className?: string }) {
  const filled = Math.round(value);

  return (
    <span className={className} aria-label={`${value} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <span key={n} style={{ color: n <= filled ? '#f5c842' : '#e8e2d9' }}>
          ★
        </span>
      ))}
    </span>
  );
}

function StarPicker({ value, onChange }: { value: number; onChange: (rating: number) => void }) {
  const [hover, setHover] = useState(0);

  return (
    <div className="flex gap-1" onMouseLeave={() => setHover(0)}>
      {[1, 2, 3, 4, 5].map((n) => (
        <button
          key={n}
          type="button"
          aria-label={`${n} star${n > 1 ? 's' : ''}`}
          aria-pressed={value === n}
          onMouseEnter={() => setHover(n)}
          onClick={() => onChange(n)}
          className="text-3xl leading-none transition-colors"
          style={{ color: n <= (hover || value) ? '#f5c842' : '#e8e2d9' }}
        >
          ★
        </button>
      ))}
    </div>
  );
}

function RatingSummary({
  ratingAvg,
  ratingCount,
  reviews,
}: {
  ratingAvg: number;
  ratingCount: number;
  reviews: LodgeReview[];
}) {
  // The bars need every review. Until a full list is available, show the average only.
  const hasAllReviews = ratingCount > 0 && reviews.length >= ratingCount;

  return (
    <div className="flex flex-col gap-6 rounded-2xl border border-[#e8e2d9] bg-white p-6 sm:flex-row sm:items-center">
      <div className="flex shrink-0 flex-col items-center gap-1 sm:w-32">
        <p
          className="text-5xl font-bold"
          style={{ fontFamily: 'var(--font-display)', color: '#1c1c1c' }}
        >
          {ratingCount > 0 ? ratingAvg.toFixed(1) : '–'}
        </p>
        <Stars value={ratingAvg} className="text-base" />
        <p className="text-xs" style={{ color: '#6b6560' }}>
          {ratingCount > 0
            ? `${ratingCount} ${ratingCount === 1 ? 'review' : 'reviews'}`
            : 'No reviews yet'}
        </p>
      </div>

      {hasAllReviews && (
        <div className="flex w-full flex-col gap-1.5">
          {[5, 4, 3, 2, 1].map((star) => {
            const count = reviews.filter((r) => r.rating === star).length;

            return (
              <div key={star} className="flex items-center gap-2 text-xs">
                <span className="w-4" style={{ color: '#6b6560' }}>
                  {star}
                </span>
                <span style={{ color: '#f5c842' }}>★</span>
                <div className="h-2 flex-1 overflow-hidden rounded-full bg-[#f1ece4]">
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${(count / reviews.length) * 100}%`,
                      backgroundColor: '#f5c842',
                    }}
                  />
                </div>
                <span className="w-4 text-right" style={{ color: '#6b6560' }}>
                  {count}
                </span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

function ReviewCard({ review }: { review: LodgeReview }) {
  return (
    <div className="rounded-2xl border border-[#e8e2d9] bg-white p-5">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div
            className="flex h-10 w-10 items-center justify-center rounded-full text-xs font-bold"
            style={{ backgroundColor: 'rgba(30,107,62,0.1)', color: '#1e6b3e' }}
          >
            {getInitials(review.authorName)}
          </div>
          <div>
            <p className="text-sm font-semibold" style={{ color: '#1c1c1c' }}>
              {review.authorName}
            </p>
            <p className="text-xs" style={{ color: '#6b6560' }}>
              {formatMonthYear(review.createdAt)}
            </p>
          </div>
        </div>
        <Stars value={review.rating} />
      </div>
      {review.body && (
        <p className="mt-3 text-sm leading-relaxed" style={{ color: '#6b6560' }}>
          {review.body}
        </p>
      )}
    </div>
  );
}

function ReviewFormCard({
  lodgeId,
  onWriteReview,
  autoOpenReview,
}: {
  lodgeId: number;
  onWriteReview: () => void;
  autoOpenReview: boolean;
}) {
  const user = useAuthStore((state) => state.user);
  const access = useAuthStore((state) => state.access);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  const { mutate: submitReview, isPending } = useCreateReview(lodgeId);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors },
  } = useForm<ReviewForm>({
    resolver: zodResolver(ReviewSchema),
    defaultValues: { rating: 0, body: '' },
  });

  const rating = watch('rating');

  const isGuest = !isAuthenticated || !access || !user;
  const isStudent = user?.role === 'STUDENT';

  // Owners and admins are signed in but can't review.
  if (!isGuest && !isStudent) {
    return (
      <div className="rounded-2xl border border-[#e8e2d9] bg-white p-6">
        <h3
          className="text-lg font-bold"
          style={{ fontFamily: 'var(--font-display)', color: '#1c1c1c' }}
        >
          Leave a review
        </h3>
        <p className="mt-2 text-sm" style={{ color: '#6b6560' }}>
          Only students can review lodges.
        </p>
      </div>
    );
  }

  const onSubmit = (values: ReviewForm) => {
    submitReview(
      { rating: values.rating, body: values.body },
      {
        onSuccess: () => {
          toast.success('Thanks for your review!');
          reset();
        },
        onError: (error) => toast.error(error.message),
      },
    );
  };

  return (
    <div className="relative overflow-hidden rounded-2xl border border-[#e8e2d9] bg-white p-6">
      <h3
        className="text-lg font-bold"
        style={{ fontFamily: 'var(--font-display)', color: '#1c1c1c' }}
      >
        Leave a review
      </h3>
      {!isGuest && (
        <p className="mt-1 text-xs" style={{ color: '#6b6560' }}>
          Reviewing as {user.firstname} {user.lastname}
        </p>
      )}

      {/* A disabled fieldset blocks every field for guests. */}
      <form onSubmit={handleSubmit(onSubmit)} className="mt-4">
        <fieldset
          disabled={isGuest || isPending}
          className={`flex flex-col gap-4 ${isGuest ? 'select-none opacity-60 blur-[2px]' : ''}`}
        >
          <Field>
            <FieldLabel>Rating</FieldLabel>
            <StarPicker
              value={rating}
              onChange={(value) => setValue('rating', value, { shouldValidate: true })}
            />
            {errors.rating && <FieldError>{errors.rating.message}</FieldError>}
          </Field>

          <Field>
            <FieldLabel htmlFor="review-body">Your review</FieldLabel>
            <textarea
              id="review-body"
              rows={4}
              placeholder="Tell other students what it's really like to live here..."
              className="w-full rounded-xl border border-[#D4C9B2] bg-off-white px-3.5 py-3 text-sm text-gray-800 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-secondary"
              {...register('body')}
            />
            {errors.body && <FieldError>{errors.body.message}</FieldError>}
          </Field>

          <div>
            <Button type="submit" className="text-white">
              {isPending ? 'Submitting...' : 'Submit review'}
            </Button>
          </div>
        </fieldset>
      </form>

      {isGuest && (
        <div className="absolute inset-0 flex items-center justify-center bg-white/70 p-6">
          <div className="flex max-w-xs flex-col items-center gap-3 text-center">
            <p className="text-sm font-semibold" style={{ color: '#1c1c1c' }}>
              Log in or sign up as a student to write a review
            </p>
            <div className="flex gap-2">
              <Button type="button" className="text-white" onClick={onWriteReview}>
                Log in to review
              </Button>

              <Button type="button" variant="outline" onClick={onWriteReview}>
                Sign up to review
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function LodgeReviews({
  lodgeId,
  ratingAvg,
  ratingCount,
  reviews,
  onWriteReview,
  autoOpenReview,
}: LodgeReviewsProps) {
  return (
    <section className="flex flex-col gap-4">
      <h2
        className="text-lg font-bold"
        style={{ fontFamily: 'var(--font-display)', color: '#1c1c1c' }}
      >
        Student reviews
      </h2>

      <RatingSummary ratingAvg={ratingAvg} ratingCount={ratingCount} reviews={reviews} />

      {reviews.length > 0 ? (
        reviews.map((review) => <ReviewCard key={review.id} review={review} />)
      ) : (
        <p
          className="rounded-2xl border border-[#e8e2d9] bg-white p-6 text-center text-sm"
          style={{ color: '#6b6560' }}
        >
          No reviews yet. Be the first to review this lodge.
        </p>
      )}

      <ReviewFormCard
        lodgeId={lodgeId}
        onWriteReview={onWriteReview}
        autoOpenReview={autoOpenReview}
      />
    </section>
  );
}
