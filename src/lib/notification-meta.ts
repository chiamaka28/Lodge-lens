import type { NotificationType } from '@/types/notification';

export const NOTIFICATION_META: Record<NotificationType, { title: string; icon: string }> = {
  LODGE_SUBMITTED: { title: 'New listing submitted', icon: '🏠' },
  LODGE_APPROVED: { title: 'Listing approved', icon: '✅' },
  LODGE_REJECTED: { title: 'Listing rejected', icon: '❌' },
  LODGE_SUSPENDED: { title: 'Listing suspended', icon: '⏸️' },
  OWNER_APPROVED: { title: 'Owner approved', icon: '👤' },
  OWNER_SUSPENDED: { title: 'Owner suspended', icon: '🚫' },
  NEW_REVIEW: { title: 'New review', icon: '⭐' },
};

export function timeAgo(value: string): string {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '';

  const seconds = Math.max(0, Math.floor((Date.now() - date.getTime()) / 1000));
  if (seconds < 60) return 'Just now';

  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes} minute${minutes > 1 ? 's' : ''} ago`;

  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours} hour${hours > 1 ? 's' : ''} ago`;

  const days = Math.floor(hours / 24);
  if (days < 7) return `${days} day${days > 1 ? 's' : ''} ago`;

  return date.toLocaleDateString('en-NG', { month: 'short', day: 'numeric', year: 'numeric' });
}
