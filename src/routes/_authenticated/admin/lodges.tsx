import { createFileRoute } from '@tanstack/react-router';
import LodgeListings from '@/components/admin/lodge-listings';

export const Route = createFileRoute('/_authenticated/admin/lodges')({
  component: LodgeListings,
});
