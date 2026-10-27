import { createFileRoute } from '@tanstack/react-router';
import AdminNotifications from '@/components/admin/notifications';

export const Route = createFileRoute('/_authenticated/admin/notifications')({
  component: AdminNotifications,
});
