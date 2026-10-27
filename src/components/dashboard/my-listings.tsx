import * as React from 'react';
import { Link } from '@tanstack/react-router';
import { CirclePlus, Eye, Search, SquarePen, Star } from 'lucide-react';

import { PageShell } from './page-shell';
import { BTN_PRIMARY, CARD, DISPLAY_FONT, INPUT } from './shared';
import { useMyLodges } from '@/hooks/use-owner';
import { useOwnerStore } from '@/stores/ownerStore';
import { ROOM_TYPE_LABEL, STATUS_STYLES, formatTimeAgo } from '@/lib/lodge-format';
import type { LodgeStatus, RoomType } from '@/types/lodge';
import type { OwnerLodge } from '@/types/owner';

const FALLBACK_IMAGE = '/lodge-2.jpg';

export default function MyListings() {
  const [search, setSearch] = React.useState('');
  const [status, setStatus] = React.useState<'ALL' | LodgeStatus>('ALL');
  const [roomType, setRoomType] = React.useState<'ALL' | RoomType>('ALL');

  const { isPending, isError, refetch } = useMyLodges();
  const allListings = useOwnerStore((s) => s.myLodges);

  const isLoading = isPending && allListings.length === 0;
  const showError = isError && allListings.length === 0;

  const listings = allListings.filter((l) => {
    const q = search.trim().toLowerCase();
    const matchesSearch =
      !q || l.name.toLowerCase().includes(q) || l.area.toLowerCase().includes(q);
    return (
      matchesSearch &&
      (status === 'ALL' || l.status === status) &&
      (roomType === 'ALL' || l.roomType === roomType)
    );
  });

  return (
    <PageShell headerTitle="My Listings">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className={`${DISPLAY_FONT} text-2xl font-bold text-black sm:text-3xl`}>
            My Listings
          </h1>
          <p className="mt-1 text-sm text-gray-600">
            Manage the accommodation listings students see on LodgeLens.
          </p>
        </div>
        <Link to="/dashboard/add-listings" className={`${BTN_PRIMARY} self-start`}>
          <CirclePlus className="size-4" />
          Add New Lodge
        </Link>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-[1fr_auto_auto]">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-gray-400" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search listings..."
            className={`${INPUT} pl-10`}
          />
        </div>
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value as 'ALL' | LodgeStatus)}
          className={`${INPUT} sm:w-44`}
          aria-label="Filter by status"
        >
          <option value="ALL">All statuses</option>
          {Object.entries(STATUS_STYLES).map(([value, { label }]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
        <select
          value={roomType}
          onChange={(e) => setRoomType(e.target.value as 'ALL' | RoomType)}
          className={`${INPUT} sm:w-44`}
          aria-label="Filter by room type"
        >
          <option value="ALL">All types</option>
          {Object.entries(ROOM_TYPE_LABEL).map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
      </div>

      {isLoading ? (
        <ul className="mt-5 flex flex-col gap-4" aria-busy="true">
          {[0, 1, 2].map((i) => (
            <ListingCardSkeleton key={i} />
          ))}
        </ul>
      ) : showError ? (
        <div className={`${CARD} mt-5 p-8 text-center`}>
          <p className="mb-3 text-sm text-gray-600">We couldn’t load your listings.</p>
          <button
            type="button"
            onClick={() => refetch()}
            className="text-sm font-medium text-primary underline underline-offset-4 hover:no-underline"
          >
            Retry
          </button>
        </div>
      ) : allListings.length === 0 ? (
        <div className={`${CARD} mt-5 flex flex-col items-center p-10 text-center`}>
          <h2 className={`${DISPLAY_FONT} text-lg font-bold text-black`}>No lodges yet</h2>
          <p className="mt-1 max-w-sm text-sm text-gray-600">
            Add your first lodge. It will go live once an admin approves it.
          </p>
          <Link to="/dashboard/add-listings" className={`${BTN_PRIMARY} mt-4`}>
            <CirclePlus className="size-4" />
            Add New Lodge
          </Link>
        </div>
      ) : (
        <>
          <ul className="mt-5 flex flex-col gap-4">
            {listings.map((l) => (
              <ListingCard key={l.id} listing={l} />
            ))}
          </ul>

          {listings.length === 0 && (
            <p className={`${CARD} mt-5 p-8 text-center text-sm text-gray-600`}>
              No listings match your search.
            </p>
          )}
        </>
      )}
    </PageShell>
  );
}

function ListingCard({ listing: l }: { listing: OwnerLodge }) {
  const { label, className } = STATUS_STYLES[l.status];
  const amenities = (l.amenities ?? []).map((a) => a.name);

  return (
    <li className={`${CARD} flex flex-col overflow-hidden sm:flex-row`}>
      <div className="relative h-44 shrink-0 sm:h-auto sm:w-48 md:w-56">
        <img src={l.images[0] ?? FALLBACK_IMAGE} alt={l.name} className="size-full object-cover" />
        <span
          className={`absolute left-3 top-3 rounded-full px-2.5 py-0.5 text-xs font-semibold ${className}`}
        >
          {label}
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-3 p-4 sm:p-5">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
          <div>
            <h2 className={`${DISPLAY_FONT} text-lg font-bold text-black`}>{l.name}</h2>
            <p className="text-xs text-gray-600">
              {l.area} · {ROOM_TYPE_LABEL[l.roomType]}
            </p>
          </div>
          <div className="sm:text-right">
            <p className={`${DISPLAY_FONT} text-lg font-bold text-primary sm:text-xl`}>
              ₦{l.rentPerYear.toLocaleString('en-NG')}/yr
            </p>
            <p className="hidden text-xs text-gray-600 sm:block">per year</p>
          </div>
        </div>

        {amenities.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {amenities.map((a) => (
              <span
                key={a}
                className="rounded-full border border-[#e8e2d9] bg-off-white px-2.5 py-1 text-xs text-gray-700"
              >
                {a}
              </span>
            ))}
          </div>
        )}

        <div className="mt-auto flex flex-col gap-3 border-t border-[#e8e2d9] pt-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-gray-600">
            {l.ratingCount > 0 ? (
              <span className="inline-flex items-center gap-1">
                <Star className="size-3.5 fill-[#f5c842] text-[#f5c842]" />
                {l.ratingAvg.toFixed(1)} ({l.ratingCount}{' '}
                {l.ratingCount === 1 ? 'review' : 'reviews'})
              </span>
            ) : (
              <span>No reviews yet</span>
            )}
            <span>
              {l.available_rooms}/{l.roomCount} rooms available
            </span>
            <span>Updated {formatTimeAgo(l.updatedAt)}</span>
          </div>

          <div className="flex gap-2">
            <Link
              to="/dashboard/edit-listings/$lodgeId"
              params={{ lodgeId: String(l.id) }}
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-primary px-4 py-1.5 text-xs font-semibold text-white lg:flex-none"
            >
              <SquarePen className="size-3.5" />
              Edit
            </Link>
            <Link
              to="/lodges/$lodgeId"
              params={{ lodgeId: String(l.id) }}
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border border-[#e8e2d9] bg-off-white px-4 py-1.5 text-xs font-semibold text-gray-700 lg:flex-none"
            >
              <Eye className="size-3.5" />
              View Listing
            </Link>
          </div>
        </div>
      </div>
    </li>
  );
}

function ListingCardSkeleton() {
  return (
    <li className={`${CARD} flex animate-pulse flex-col overflow-hidden sm:flex-row`}>
      <div className="h-44 shrink-0 bg-black/10 sm:h-auto sm:w-48 md:w-56" />
      <div className="flex flex-1 flex-col gap-3 p-4 sm:p-5">
        <div className="h-5 w-1/2 rounded bg-black/10" />
        <div className="h-3 w-1/3 rounded bg-black/10" />
        <div className="flex gap-2">
          <div className="h-6 w-20 rounded-full bg-black/10" />
          <div className="h-6 w-24 rounded-full bg-black/10" />
          <div className="h-6 w-16 rounded-full bg-black/10" />
        </div>
        <div className="mt-auto h-8 border-t border-[#e8e2d9] pt-3" />
      </div>
    </li>
  );
}
