import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  getNotifications,
  markAllNotificationsRead,
  markNotificationRead,
} from '@/lib/api/notification';
import { useAuthStore } from '@/stores/authStore';
import { useNotificationStore } from '@/stores/notificationStore';
import type { NotificationActionResponse, NotificationsResponse } from '@/types/notification';

/** Also keeps the header bell count fresh, so it polls once a minute. */
export function useNotifications() {
  const access = useAuthStore((state) => state.access);
  const setNotifications = useNotificationStore((state) => state.setNotifications);

  return useQuery<NotificationsResponse, Error>({
    queryKey: ['notifications'],
    queryFn: async () => {
      const response = await getNotifications(access);
      setNotifications(response.data, response.unreadCount);
      return response;
    },
    enabled: !!access,
    refetchInterval: 1000 * 60,
  });
}

export function useMarkNotificationRead() {
  const access = useAuthStore((state) => state.access);
  const markRead = useNotificationStore((state) => state.markRead);
  const queryClient = useQueryClient();

  return useMutation<NotificationActionResponse, Error, number>({
    mutationFn: (id) => markNotificationRead(id, access),
    onSuccess: (_response, id) => {
      markRead(id);
      queryClient.invalidateQueries({ queryKey: ['notifications'] });
    },
  });
}

export function useMarkAllNotificationsRead() {
  const access = useAuthStore((state) => state.access);
  const markAllRead = useNotificationStore((state) => state.markAllRead);
  const queryClient = useQueryClient();

  return useMutation<NotificationActionResponse, Error, void>({
    mutationFn: () => markAllNotificationsRead(access),
    onSuccess: () => {
      markAllRead();
      queryClient.invalidateQueries({ queryKey: ['notifications'] });
    },
  });
}
