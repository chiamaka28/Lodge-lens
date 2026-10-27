import { createFileRoute } from '@tanstack/react-router';
import AdminProfile from '@/components/admin/profile';

export const Route = createFileRoute('/_authenticated/admin/profile')({
  component: AdminProfile,
});
