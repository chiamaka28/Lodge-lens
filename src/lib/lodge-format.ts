import type { LodgeStatus, RoomType } from '@/types/lodge';

export const ROOM_TYPE_LABEL: Record<RoomType, string> = {
  SELF_CONTAIN: 'Self-contain',
  SINGLE_ROOM: 'Single room',
  FLAT: 'Flat',
};

/** Label and colours for each lodge status, shared by the owner dashboard pages. */
export const STATUS_STYLES: Record<LodgeStatus, { label: string; className: string }> = {
  APPROVED: { label: 'Active', className: 'bg-[#e3efe9] text-primary' },
  PENDING: { label: 'Pending approval', className: 'bg-[#fdf3dc] text-[#a16207]' },
  REJECTED: { label: 'Rejected', className: 'bg-[#fde8e4] text-[#c0392b]' },
  SUSPENDED: { label: 'Suspended', className: 'bg-[#eceae6] text-gray-600' },
};

/** Turns a date string into "2 days ago", "last week", "just now" and so on. */
export function formatTimeAgo(value: string): string {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return '';
  }

  const seconds = Math.round((date.getTime() - Date.now()) / 1000);
  const rtf = new Intl.RelativeTimeFormat('en', { numeric: 'auto' });
  const units: Array<[Intl.RelativeTimeFormatUnit, number]> = [
    ['year', 31536000],
    ['month', 2592000],
    ['week', 604800],
    ['day', 86400],
    ['hour', 3600],
    ['minute', 60],
  ];

  for (const [unit, size] of units) {
    if (Math.abs(seconds) >= size) {
      return rtf.format(Math.round(seconds / size), unit);
    }
  }

  return 'just now';
}
