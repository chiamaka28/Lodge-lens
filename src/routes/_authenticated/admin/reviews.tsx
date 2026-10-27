import { createFileRoute } from '@tanstack/react-router';
import Reviews from '@/components/admin/reviews';

export const Route = createFileRoute('/_authenticated/admin/reviews')({
  component: Reviews,
});
