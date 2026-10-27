import { createFileRoute } from '@tanstack/react-router';
import Profile from '@/components/dashboard/profile';

export const Route = createFileRoute('/_authenticated/dashboard/profile')({
  component: Profile,
});
