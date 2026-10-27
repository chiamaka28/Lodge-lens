import { createFileRoute } from '@tanstack/react-router';
import Owners from '@/components/admin/owners';

export const Route = createFileRoute('/_authenticated/admin/owners')({
  component: Owners,
});
