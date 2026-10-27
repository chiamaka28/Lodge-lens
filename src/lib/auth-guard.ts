import { redirect } from '@tanstack/react-router';
import { useAuthStore } from '@/stores/authStore';

type Role = 'ADMIN' | 'LODGE_OWNER' | 'STUDENT';

export function requireRole(role: Role) {
  const { isAuthenticated, access, user } = useAuthStore.getState();

  if (!isAuthenticated || !access || !user) {
    throw redirect({ to: '/login' });
  }
  if (user.role !== role) {
    throw redirect({ to: '/' });
  }
}
