import { createFileRoute, Outlet } from '@tanstack/react-router';
import { requireRole } from '@/lib/auth-guard';

export const Route = createFileRoute('/_authenticated/admin')({
  beforeLoad: () => requireRole('ADMIN'),
  component: Outlet,
});
