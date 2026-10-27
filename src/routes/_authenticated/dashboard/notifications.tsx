import { createFileRoute } from '@tanstack/react-router';
import Notifications from '@/components/dashboard/notifications';

export const Route = createFileRoute('/_authenticated/dashboard/notifications')({
  component: Notifications,
});
