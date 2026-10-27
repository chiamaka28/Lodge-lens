import { Link } from '@tanstack/react-router';
import { Ban, Bell, Check, Clock, Eye, Star, X } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { toast } from 'sonner';

import { PageShell } from './page-shell';
import { CARD, DISPLAY_FONT } from './shared';
import {
  useMarkAllNotificationsRead,
  useMarkNotificationRead,
  useNotifications,
} from '@/hooks/use-notification';
import { useNotificationStore } from '@/stores/notificationStore';
import { formatTimeAgo } from '@/lib/lodge-format';
import type { NotificationItem, NotificationType } from '@/types/notification';

type Tone = 'success' | 'danger' | 'warning' | 'neutral';

const TYPE_CONFIG: Record<NotificationType, { title: string; icon: LucideIcon; tone: Tone }> = {
  LODGE_APPROVED: { title: 'Your listing has been approved', icon: Check, tone: 'success' },
  LODGE_REJECTED: { title: 'Your listing has been rejected', icon: X, tone: 'danger' },
  LODGE_SUSPENDED: { title: 'Your listing has been suspended', icon: Ban, tone: 'warning' },
  LODGE_SUBMITTED: { title: 'New listing awaiting approval', icon: Clock, tone: 'warning' },
  OWNER_APPROVED: { title: 'Your account has been approved', icon: Check, tone: 'success' },
  OWNER_SUSPENDED: { title: 'Your account has been suspended', icon: Ban, tone: 'danger' },
  NEW_REVIEW: { title: 'You received a new review', icon: Star, tone: 'neutral' },
};

const ICON_STYLES: Record<Tone, string> = {
  success: 'bg-[#e3efe9] text-primary',
  danger: 'bg-[#fde8e4] text-[#c0392b]',
  warning: 'bg-[#fdf3dc] text-[#a16207]',
  neutral: 'bg-[#eeeeee] text-gray-600',
};

// Unread notifications get a light tint and a coloured border.
const UNREAD_STYLES: Record<Tone, string> = {
  success: 'border-[#cfe0d7] bg-[#eef3f0]',
  danger: 'border-[#f2cfc8] bg-[#f6ece9]',
  warning: 'border-[#f1e3bd] bg-[#faf5e8]',
  neutral: 'border-[#e8e2d9] bg-[#f3f1ed]',
};

const ACTION_BUTTON =
  'inline-flex items-center gap-1.5 rounded-full bg-primary px-3.5 py-1.5 text-xs font-semibold text-white';

export default function Notifications() {
  const { isPending, isError, refetch } = useNotifications();
  const notifications = useNotificationStore((s) => s.notifications);

  const { mutate: markRead } = useMarkNotificationRead();
  const { mutate: markAllRead, isPending: isMarkingAll } = useMarkAllNotificationsRead();

  const isLoading = isPending && notifications.length === 0;
  const showError = isError && notifications.length === 0;
  const unreadCount = notifications.filter((n) => !n.isRead).length;

  const handleMarkRead = (id: number) =>
    markRead(id, { onError: () => toast.error('Could not update the notification.') });

  const handleMarkAll = () =>
    markAllRead(undefined, {
      onError: () => toast.error('Could not mark notifications as read.'),
    });

  return (
    <PageShell headerTitle="Notifications" narrow>
      <div className="flex items-start justify-between gap-3">
        <div>
          <h1 className={`${DISPLAY_FONT} text-2xl font-bold text-black sm:text-3xl`}>
            Notifications
          </h1>
          <p className="mt-1 text-sm text-gray-600">
            {isLoading
              ? 'Loading your notifications...'
              : unreadCount > 0
                ? `${unreadCount} unread ${unreadCount === 1 ? 'notification' : 'notifications'}`
                : 'You’re all caught up'}
          </p>
        </div>
        {unreadCount > 0 && (
          <button
            type="button"
            onClick={handleMarkAll}
            disabled={isMarkingAll}
            className="shrink-0 text-sm font-semibold text-primary underline underline-offset-4 hover:no-underline disabled:opacity-50"
          >
            Mark all as read
          </button>
        )}
      </div>

      {isLoading ? (
        <ul className="mt-6 flex flex-col gap-3" aria-busy="true">
          {[0, 1, 2].map((i) => (
            <NotificationSkeleton key={i} />
          ))}
        </ul>
      ) : showError ? (
        <div className={`${CARD} mt-6 p-8 text-center`}>
          <p className="mb-3 text-sm text-gray-600">We couldn’t load your notifications.</p>
          <button
            type="button"
            onClick={() => refetch()}
            className="text-sm font-medium text-primary underline underline-offset-4 hover:no-underline"
          >
            Retry
          </button>
        </div>
      ) : notifications.length === 0 ? (
        <div className={`${CARD} mt-6 flex flex-col items-center p-10 text-center`}>
          <div className="mb-3 rounded-full bg-primary/10 p-3">
            <Bell className="size-6 text-primary" />
          </div>
          <h2 className={`${DISPLAY_FONT} text-lg font-bold text-black`}>No notifications yet</h2>
          <p className="mt-1 max-w-sm text-sm text-gray-600">
            You’ll be told here when a listing is approved or a student leaves a review.
          </p>
        </div>
      ) : (
        <ul className="mt-6 flex flex-col gap-3">
          {notifications.map((n) => (
            <NotificationCard key={n.id} notification={n} onMarkRead={handleMarkRead} />
          ))}
        </ul>
      )}
    </PageShell>
  );
}

function NotificationCard({
  notification: n,
  onMarkRead,
}: {
  notification: NotificationItem;
  onMarkRead: (id: number) => void;
}) {
  const { title, icon: Icon, tone } = TYPE_CONFIG[n.type];

  const markIfUnread = () => {
    if (!n.isRead) onMarkRead(n.id);
  };

  return (
    <li
      className={`flex gap-3 rounded-2xl border p-4 sm:gap-4 sm:p-5 ${
        n.isRead ? 'border-[#e8e2d9] bg-white' : UNREAD_STYLES[tone]
      }`}
    >
      <div
        className={`flex size-10 shrink-0 items-center justify-center rounded-full ${ICON_STYLES[tone]}`}
      >
        <Icon className="size-4" />
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-3">
          <h2 className="flex items-center gap-2 text-sm font-bold text-black sm:text-base">
            {title}
            {!n.isRead && (
              <span className="size-2 shrink-0 rounded-full bg-[#e8604c]" aria-label="Unread" />
            )}
          </h2>
          <span className="shrink-0 text-xs text-gray-600">{formatTimeAgo(n.createdAt)}</span>
        </div>

        <p className="mt-1 text-sm text-gray-700">{n.message}</p>

        <div className="mt-3 flex flex-wrap items-center gap-3">
          <NotificationAction notification={n} onOpen={markIfUnread} />
          {!n.isRead && (
            <button
              type="button"
              onClick={() => onMarkRead(n.id)}
              className="text-xs font-medium text-gray-600 underline underline-offset-4 hover:no-underline"
            >
              Mark as read
            </button>
          )}
        </div>
      </div>
    </li>
  );
}

function NotificationAction({
  notification: n,
  onOpen,
}: {
  notification: NotificationItem;
  onOpen: () => void;
}) {
  // Approved listings and reviews open the public lodge page.
  if (n.lodgeId !== null && (n.type === 'LODGE_APPROVED' || n.type === 'NEW_REVIEW')) {
    return (
      <Link
        to="/lodges/$lodgeId"
        params={{ lodgeId: String(n.lodgeId) }}
        onClick={onOpen}
        className={ACTION_BUTTON}
      >
        {n.type === 'NEW_REVIEW' ? <Star className="size-3.5" /> : <Eye className="size-3.5" />}
        {n.type === 'NEW_REVIEW' ? 'View Review' : 'View Listing'}
      </Link>
    );
  }

  // Rejected and suspended listings are not public, so they go to My Listings.
  if (n.type === 'LODGE_REJECTED' || n.type === 'LODGE_SUSPENDED') {
    return (
      <Link to="/dashboard/listings" onClick={onOpen} className={ACTION_BUTTON}>
        <Eye className="size-3.5" />
        My Listings
      </Link>
    );
  }

  return null;
}

function NotificationSkeleton() {
  return (
    <li className="flex animate-pulse gap-4 rounded-2xl border border-[#e8e2d9] bg-white p-5">
      <div className="size-10 shrink-0 rounded-full bg-black/10" />
      <div className="flex-1 space-y-3">
        <div className="h-4 w-1/2 rounded bg-black/10" />
        <div className="h-3 w-3/4 rounded bg-black/10" />
        <div className="h-7 w-28 rounded-full bg-black/10" />
      </div>
    </li>
  );
}
