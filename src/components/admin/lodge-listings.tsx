import * as React from 'react';
import { Link } from '@tanstack/react-router';
import { Check, Eye, Search, Star, X } from 'lucide-react';
import { toast } from 'sonner';

import { PageShell } from '@/components/dashboard/page-shell';
import { CARD, DISPLAY_FONT, INPUT } from '@/components/dashboard/shared';
import { useAdminLodges, useUpdateLodgeStatus } from '@/hooks/use-admin';
import { timeAgo } from '@/lib/notification-meta';
import { useAdminStore } from '@/stores/adminStores';
import type { AdminLodgeListItem, LodgeStatus, RoomType } from '@/types/admin';
import {
  ACT_APPROVE,
  ACT_DANGER,
  ACT_VIEW,
  ACT_WARN,
  Badge,
  ErrorBlock,
  LoadingBlock,
} from './shared';

const LIMIT = 10;

const STATUS_BADGE: Record<
  LodgeStatus,
  { tone: 'green' | 'yellow' | 'gray' | 'red'; label: string }
> = {
  APPROVED: { tone: 'green', label: 'Active' },
  PENDING: { tone: 'yellow', label: 'Pending Approval' },
  SUSPENDED: { tone: 'gray', label: 'Suspended' },
  REJECTED: { tone: 'red', label: 'Rejected' },
};

const ROOM_TYPE_LABEL: Record<RoomType, string> = {
  SELF_CONTAIN: 'Self-contain',
  SINGLE_ROOM: 'Single room',
  FLAT: 'Flat',
};

function useDebounced<T>(value: T, delay = 400): T {
  const [debounced, setDebounced] = React.useState(value);

  React.useEffect(() => {
    const id = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(id);
  }, [value, delay]);

  return debounced;
}

export default function LodgeListings() {
  const [page, setPage] = React.useState(1);
  const [searchInput, setSearchInput] = React.useState('');
  const [status, setStatus] = React.useState<LodgeStatus | ''>('');
  const [roomType, setRoomType] = React.useState<RoomType | ''>('');

  const search = useDebounced(searchInput);

  // Go back to page 1 whenever a filter changes.
  React.useEffect(() => {
    setPage(1);
  }, [search, status, roomType]);

  const { isLoading, isError, error, refetch, isPlaceholderData } = useAdminLodges({
    page,
    limit: LIMIT,
    status,
    roomType,
    search,
  });
  const lodges = useAdminStore((s) => s.lodges);
  const pagination = useAdminStore((s) => s.lodgesPagination);
  const { mutate: changeStatus, isPending, variables } = useUpdateLodgeStatus();

  const decide = (lodge: AdminLodgeListItem, next: LodgeStatus, message: string) => {
    changeStatus(
      { lodgeId: lodge.id, status: next },
      {
        onSuccess: () => toast.success(`${lodge.name} ${message}`),
        onError: (err) => toast.error(err.message),
      },
    );
  };

  const actions = (l: AdminLodgeListItem) => {
    const busy = isPending && variables?.lodgeId === l.id;
    const saving = (next: LodgeStatus, label: string) =>
      busy && variables?.status === next ? 'Saving...' : label;

    return (
      <div className="flex flex-wrap gap-2">
        <Link to="/lodges/$lodgeId" params={{ lodgeId: String(l.id) }} className={ACT_VIEW}>
          <Eye className="size-3.5" />
          View
        </Link>

        {l.status === 'APPROVED' && (
          <button
            type="button"
            disabled={busy}
            className={ACT_WARN}
            onClick={() => decide(l, 'SUSPENDED', 'deactivated')}
          >
            {saving('SUSPENDED', 'Deactivate')}
          </button>
        )}

        {l.status === 'SUSPENDED' && (
          <button
            type="button"
            disabled={busy}
            className={ACT_APPROVE}
            onClick={() => decide(l, 'APPROVED', 'activated')}
          >
            {saving('APPROVED', 'Activate')}
          </button>
        )}

        {l.status === 'PENDING' && (
          <>
            <button
              type="button"
              disabled={busy}
              className={ACT_APPROVE}
              onClick={() => decide(l, 'APPROVED', 'approved')}
            >
              <Check className="size-3.5" />
              {saving('APPROVED', 'Approve')}
            </button>
            <button
              type="button"
              disabled={busy}
              className={ACT_DANGER}
              onClick={() => decide(l, 'REJECTED', 'rejected')}
            >
              <X className="size-3.5" />
              {saving('REJECTED', 'Reject')}
            </button>
          </>
        )}

        {l.status === 'REJECTED' && (
          <button
            type="button"
            disabled={busy}
            className={ACT_APPROVE}
            onClick={() => decide(l, 'APPROVED', 'approved')}
          >
            <Check className="size-3.5" />
            {saving('APPROVED', 'Approve')}
          </button>
        )}

        {/* TODO: add a Delete button once DELETE /api/lodges/:id exists. */}
      </div>
    );
  };

  const ownerName = (l: AdminLodgeListItem) =>
    l.owner ? `${l.owner.firstname} ${l.owner.lastname}` : l.contactName;

  return (
    <PageShell headerTitle="Lodge Listings">
      <h1 className={`${DISPLAY_FONT} text-2xl font-bold text-black sm:text-3xl`}>
        Lodge Listings
      </h1>
      <p className="mt-1 text-sm text-gray-600">
        Review and manage accommodation listings on LodgeLens.
      </p>

      <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-[1fr_auto_auto]">
        <div className="relative sm:col-span-2 lg:col-span-1">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-gray-400" />
          <input
            type="search"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            placeholder="Search lodges, owners, areas..."
            className={`${INPUT} pl-10`}
          />
        </div>
        <select
          className={`${INPUT} lg:w-44`}
          value={status}
          onChange={(e) => setStatus(e.target.value as LodgeStatus | '')}
          aria-label="Filter by status"
        >
          <option value="">All statuses</option>
          {Object.entries(STATUS_BADGE).map(([value, b]) => (
            <option key={value} value={value}>
              {b.label}
            </option>
          ))}
        </select>
        <select
          className={`${INPUT} lg:w-44`}
          value={roomType}
          onChange={(e) => setRoomType(e.target.value as RoomType | '')}
          aria-label="Filter by room type"
        >
          <option value="">All types</option>
          {Object.entries(ROOM_TYPE_LABEL).map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
      </div>

      {isLoading && lodges.length === 0 && <LoadingBlock />}
      {isError && <ErrorBlock message={error.message} onRetry={() => refetch()} />}

      {!isLoading && !isError && lodges.length === 0 && (
        <p className={`${CARD} mt-5 p-8 text-center text-sm text-gray-600`}>
          No lodges match your filters.
        </p>
      )}

      {lodges.length > 0 && (
        <div className={isPlaceholderData ? 'opacity-60 transition-opacity' : ''}>
          {/* Table: md and up */}
          <div className={`${CARD} mt-5 hidden overflow-x-auto md:block`}>
            <table className="w-full min-w-[960px] text-left text-sm">
              <thead>
                <tr className="text-xs font-semibold text-gray-600">
                  {[
                    'Lodge',
                    'Owner',
                    'Area',
                    'Type',
                    'Price',
                    'Rooms',
                    'Rating',
                    'Status',
                    'Updated',
                    'Actions',
                  ].map((h) => (
                    <th key={h} className="px-3 py-3.5 first:pl-5 last:pr-5">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {lodges.map((l) => (
                  <tr key={l.id} className="border-t border-[#e8e2d9] align-middle">
                    <td className="px-3 py-4 pl-5 font-semibold text-black">{l.name}</td>
                    <td className="px-3 py-4 text-xs text-gray-600">{ownerName(l)}</td>
                    <td className="px-3 py-4 text-gray-600">{l.area}</td>
                    <td className="px-3 py-4 text-gray-600">{ROOM_TYPE_LABEL[l.roomType]}</td>
                    <td className="whitespace-nowrap px-3 py-4 font-semibold text-primary">
                      ₦{l.rentPerYear.toLocaleString('en-NG')}/yr
                    </td>
                    <td className="px-3 py-4 text-gray-600">
                      {l.available_rooms}/{l.roomCount}
                    </td>
                    <td className="px-3 py-4">
                      {l.ratingCount > 0 ? (
                        <span className="inline-flex items-center gap-1 text-gray-700">
                          <Star className="size-3.5 fill-[#f5c842] text-[#f5c842]" />
                          {l.ratingAvg.toFixed(1)}
                        </span>
                      ) : (
                        <span className="text-xs text-gray-400">No reviews</span>
                      )}
                    </td>
                    <td className="px-3 py-4">
                      <Badge tone={STATUS_BADGE[l.status].tone}>
                        {STATUS_BADGE[l.status].label}
                      </Badge>
                    </td>
                    <td className="whitespace-nowrap px-3 py-4 text-xs text-gray-600">
                      {timeAgo(l.updatedAt)}
                    </td>
                    <td className="px-3 py-4 pr-5">{actions(l)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Cards: below md */}
          <ul className="mt-5 flex flex-col gap-3 md:hidden">
            {lodges.map((l) => (
              <li key={l.id} className={`${CARD} flex flex-col gap-3 p-4`}>
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="font-bold text-black">{l.name}</p>
                    <p className="text-xs text-gray-600">{ownerName(l)}</p>
                  </div>
                  <Badge tone={STATUS_BADGE[l.status].tone}>{STATUS_BADGE[l.status].label}</Badge>
                </div>
                <p className="text-xs text-gray-600">
                  {l.area} · {ROOM_TYPE_LABEL[l.roomType]} · {l.available_rooms}/{l.roomCount} rooms
                </p>
                <div className="flex items-center justify-between text-sm">
                  <span className="font-semibold text-primary">
                    ₦{l.rentPerYear.toLocaleString('en-NG')}/yr
                  </span>
                  {l.ratingCount > 0 && (
                    <span className="inline-flex items-center gap-1 text-gray-700">
                      <Star className="size-3.5 fill-[#f5c842] text-[#f5c842]" />
                      {l.ratingAvg.toFixed(1)}
                    </span>
                  )}
                </div>
                <p className="text-xs text-gray-500">Updated {timeAgo(l.updatedAt)}</p>
                {actions(l)}
              </li>
            ))}
          </ul>
        </div>
      )}

      {pagination && pagination.totalPages > 1 && (
        <div className="mt-5 flex items-center justify-between gap-3">
          <p className="text-xs text-gray-600">
            Page {pagination.page} of {pagination.totalPages} · {pagination.total} lodges
          </p>
          <div className="flex gap-2">
            <button
              type="button"
              className={ACT_VIEW}
              disabled={!pagination.hasPreviousPage}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
            >
              Previous
            </button>
            <button
              type="button"
              className={ACT_VIEW}
              disabled={!pagination.hasNextPage}
              onClick={() => setPage((p) => p + 1)}
            >
              Next
            </button>
          </div>
        </div>
      )}
    </PageShell>
  );
}
