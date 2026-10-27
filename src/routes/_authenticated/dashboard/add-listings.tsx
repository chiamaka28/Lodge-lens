import { createFileRoute } from '@tanstack/react-router';
import AddLodge from '@/components/dashboard/add-lodge';

export const Route = createFileRoute('/_authenticated/dashboard/add-listings')({
  component: AddLodge,
});
