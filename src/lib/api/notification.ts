import type { NotificationActionResponse, NotificationsResponse } from '@/types/notification';

export async function getNotifications(access: string | null): Promise<NotificationsResponse> {
  const backendUrl = import.meta.env.VITE_BACKEND_URL;

  const response = await fetch(`${backendUrl}/api/notifications`, {
    method: 'GET',
    headers: {
      Authorization: `Bearer ${access}`,
    },
  });

  if (!response.ok) {
    throw new Error('Failed to fetch notifications');
  }

  const data: NotificationsResponse = await response.json();
  console.log(data);
  return data;
}

export async function markNotificationRead(
  id: number,
  access: string | null,
): Promise<NotificationActionResponse> {
  const backendUrl = import.meta.env.VITE_BACKEND_URL;

  const response = await fetch(`${backendUrl}/api/notifications/${id}/read`, {
    method: 'PATCH',
    headers: {
      Authorization: `Bearer ${access}`,
    },
  });

  if (!response.ok) {
    throw new Error('Failed to mark notification as read');
  }

  const data: NotificationActionResponse = await response.json();
  return data;
}

export async function markAllNotificationsRead(
  access: string | null,
): Promise<NotificationActionResponse> {
  const backendUrl = import.meta.env.VITE_BACKEND_URL;

  const response = await fetch(`${backendUrl}/api/notifications/read-all`, {
    method: 'PATCH',
    headers: {
      Authorization: `Bearer ${access}`,
    },
  });

  if (!response.ok) {
    throw new Error('Failed to mark notifications as read');
  }

  const data: NotificationActionResponse = await response.json();
  return data;
}
