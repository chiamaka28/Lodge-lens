import { createFileRoute } from '@tanstack/react-router';
import OwnerDashboard from '@/components/owner-overview';

export const Route = createFileRoute('/_authenticated/dashboard/')({
  component: OwnerDashboard,
});
