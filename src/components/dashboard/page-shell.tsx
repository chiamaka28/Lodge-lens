import * as React from 'react';
import { Link, useNavigate } from '@tanstack/react-router';
import { useQueryClient } from '@tanstack/react-query';
import { Bell, LogOut } from 'lucide-react';
import { useNotifications } from '@/hooks/use-notification';
import { useAdminStore } from '@/stores/adminStores';
import { useNotificationStore } from '@/stores/notificationStore';

import { SidebarTrigger } from '@/components/ui/sidebar';
import { useAuthStore } from '@/stores/authStore';
import { DISPLAY_FONT } from './shared';

export function DashboardHeader({ title }: { title: string }) {
  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const isAdmin = user?.role === 'ADMIN';
  const initials = user
    ? `${user.firstname?.[0] ?? ''}${user.lastname?.[0] ?? ''}`.toUpperCase()
    : '';

  useNotifications(); // keeps the count fresh on every dashboard page
  const unreadCount = useNotificationStore((s) => s.unreadCount);
  const handleLogout = () => {
    logout();
    useAdminStore.getState().reset();
    useNotificationStore.getState().reset();
    queryClient.clear();
    navigate({ to: '/login' });
  };

  return (
    <header className="sticky top-0 z-20 flex h-16 items-center justify-between gap-3 border-b border-[#e8e2d9] bg-white px-4 sm:px-6">
      <div className="flex min-w-0 items-center gap-2">
        <SidebarTrigger />
        <span className={`${DISPLAY_FONT} truncate text-lg font-bold text-black`}>{title}</span>
      </div>

      <div className="flex items-center gap-3 sm:gap-4">
        <Link
          to={(isAdmin ? '/admin/notifications' : '/dashboard/notifications') as string}
          className="relative"
          aria-label="Notifications"
        >
          <Bell className="size-5 text-gray-600" />
          {unreadCount > 0 && (
            <span className="absolute -right-1.5 -top-1.5 flex min-w-4 items-center justify-center rounded-full bg-[#e8604c] px-1 text-[10px] font-bold text-white">
              {unreadCount > 99 ? '99+' : unreadCount}
            </span>
          )}
        </Link>

        <div className="flex items-center gap-2">
          <div
            className={`flex size-8 items-center justify-center rounded-full text-xs font-bold text-white ${
              isAdmin ? 'bg-[#e8604c]' : 'bg-primary'
            }`}
          >
            {initials}
          </div>
          <span className="hidden text-sm font-medium text-black sm:inline">
            {user?.firstname} {user?.lastname}
          </span>
        </div>

        <button
          type="button"
          onClick={handleLogout}
          aria-label="Log out"
          title="Log out"
          className="inline-flex items-center gap-1.5 rounded-full border border-[#e8e2d9] bg-off-white px-2.5 py-1.5 text-xs font-semibold text-gray-700 hover:bg-[#f1ece4] sm:px-3"
        >
          <LogOut className="size-4" />
          <span className="hidden sm:inline">Log out</span>
        </button>
      </div>
    </header>
  );
}

interface PageShellProps {
  headerTitle: string;
  children: React.ReactNode;
  /** Use a narrower column for forms and feeds. */
  narrow?: boolean;
}

export function PageShell({ headerTitle, children, narrow = false }: PageShellProps) {
  return (
    <div className="min-h-svh bg-off-white">
      <DashboardHeader title={headerTitle} />
      <div
        className={`mx-auto w-full px-4 py-6 sm:px-6 md:py-8 ${narrow ? 'max-w-4xl' : 'max-w-6xl'}`}
      >
        {children}
      </div>
    </div>
  );
}
