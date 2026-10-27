import { createFileRoute } from '@tanstack/react-router';
import MyListings from '@/components/dashboard/my-listings';

export const Route = createFileRoute('/_authenticated/dashboard/listings')({
  component: MyListings,
});
