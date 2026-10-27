export type NotificationType =
  | 'LODGE_SUBMITTED'
  | 'LODGE_APPROVED'
  | 'LODGE_REJECTED'
  | 'LODGE_SUSPENDED'
  | 'OWNER_APPROVED'
  | 'OWNER_SUSPENDED'
  | 'NEW_REVIEW';

export interface NotificationItem {
  id: number;
  type: NotificationType;
  message: string;
  isRead: boolean;
  createdAt: string;
  userId: number;
  lodgeId: number | null;
}

export interface AppNotification {
  id: number;
  type: NotificationType;
  message: string;
  isRead: boolean;
  createdAt: string;
  userId: number;
  lodgeId: number | null;
}

export interface NotificationsResponse {
  success: boolean;
  data: AppNotification[];
  unreadCount: number;
}

export interface NotificationActionResponse {
  success: boolean;
  message: string;
}
