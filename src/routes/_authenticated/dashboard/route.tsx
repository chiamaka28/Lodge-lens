import { createFileRoute, Outlet } from '@tanstack/react-router';
import { requireRole } from '@/lib/auth-guard';

export const Route = createFileRoute('/_authenticated/dashboard')({
  beforeLoad: () => requireRole('LODGE_OWNER'),
  component: Outlet,
});
