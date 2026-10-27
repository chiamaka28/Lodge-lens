import { toast } from 'sonner';

import { PageShell } from '@/components/dashboard/page-shell';
import { CARD, DISPLAY_FONT } from '@/components/dashboard/shared';
import {
  useMarkAllNotificationsRead,
  useMarkNotificationRead,
  useNotifications,
} from '@/hooks/use-notification';
import { NOTIFICATION_META, timeAgo } from '@/lib/notification-meta';
import { useNotificationStore } from '@/stores/notificationStore';
import { ErrorBlock, LoadingBlock } from './shared';

export default function AdminNotifications() {
  const { isLoading, isError, error, refetch } = useNotifications();
  const notifications = useNotificationStore((s) => s.notifications);
  const unread = useNotificationStore((s) => s.unreadCount);

  const {
    mutate: markRead,
    isPending: markingOne,
    variables: markingId,
  } = useMarkNotificationRead();
  const { mutate: markAll, isPending: markingAll } = useMarkAllNotificationsRead();

  const handleMarkAll = () => markAll(undefined, { onError: (err) => toast.error(err.message) });

  return (
    <PageShell headerTitle="Notifications" narrow>
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className={`${DISPLAY_FONT} text-2xl font-bold text-black sm:text-3xl`}>
            Notifications
          </h1>
          <p className="mt-1 text-sm text-gray-600">
            Platform events and activity requiring your attention.
          </p>
        </div>
        {unread > 0 && (
          <button
            type="button"
            disabled={markingAll}
            onClick={handleMarkAll}
            className="shrink-0 rounded-xl border border-[#e8e2d9] bg-white px-3 py-2 text-xs font-semibold text-primary hover:bg-off-white disabled:opacity-60 sm:px-4 sm:text-sm"
          >
            {markingAll ? 'Saving...' : `Mark all as read (${unread})`}
          </button>
        )}
      </div>

      {isLoading && notifications.length === 0 && <LoadingBlock />}
      {isError && <ErrorBlock message={error.message} onRetry={() => refetch()} />}

      {!isLoading && !isError && notifications.length === 0 && (
        <p className={`${CARD} mt-6 p-8 text-center text-sm text-gray-600`}>
          No notifications yet.
        </p>
      )}

      <ul className="mt-6 flex flex-col gap-3">
        {notifications.map((n) => {
          const meta = NOTIFICATION_META[n.type];
          const busy = markingOne && markingId === n.id;

          return (
            <li
              key={n.id}
              className={`flex gap-3 rounded-2xl border p-4 sm:gap-4 sm:p-5 ${
                n.isRead ? 'border-[#e8e2d9] bg-white' : 'border-[#d6d8d0] bg-[#f0efe9]'
              }`}
            >
              <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#e8ebe5] text-base">
                {meta.icon}
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex flex-col gap-0.5 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
                  <p className="text-sm font-bold text-black">{meta.title}</p>
                  <span className="flex shrink-0 items-center gap-1.5 text-xs text-gray-600">
                    {!n.isRead && (
                      <span className="size-2 rounded-full bg-primary" aria-label="Unread" />
                    )}
                    {timeAgo(n.createdAt)}
                  </span>
                </div>

                <p className="mt-1 text-sm text-gray-600">{n.message}</p>

                {!n.isRead && (
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() => markRead(n.id, { onError: (err) => toast.error(err.message) })}
                    className="mt-2 text-xs font-medium text-primary underline underline-offset-2 disabled:opacity-60"
                  >
                    {busy ? 'Saving...' : 'Mark as read'}
                  </button>
                )}
              </div>
            </li>
          );
        })}
      </ul>
    </PageShell>
  );
}
