import { Link } from '@tanstack/react-router';
import { Bell } from 'lucide-react';
import { useNotifications } from '@/hooks/use-notification';
import { useNotificationStore } from '@/stores/notificationStore';

export function NotificationBell() {
  useNotifications();
  const unread = useNotificationStore((s) => s.notifications.filter((n) => !n.isRead).length);

  return (
    <Link
      to="/dashboard/notifications"
      className="relative"
      aria-label={unread > 0 ? `Notifications, ${unread} unread` : 'Notifications'}
    >
      <Bell className="size-5 text-gray-600" />
      {unread > 0 && (
        <span className="absolute -right-1.5 -top-1.5 flex size-4 items-center justify-center rounded-full bg-[#e8604c] text-[10px] font-bold text-white">
          {unread > 9 ? '9+' : unread}
        </span>
      )}
    </Link>
  );
}
