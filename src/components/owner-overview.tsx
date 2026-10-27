import { Link } from '@tanstack/react-router';
import { CirclePlus, Eye, SquarePen, Star } from 'lucide-react';
import { toast } from 'sonner';
// import { SidebarTrigger } from '@/components/ui/sidebar';
import { useAuthStore } from '@/stores/authStore';
import { useOwnerStore } from '@/stores/ownerStore';
import { useMyLodges, useUpdateAvailableRooms } from '@/hooks/use-owner';
import type { LodgeStatus, RoomType } from '@/types/lodge';
import type { OwnerLodge } from '@/types/owner';
// import { NotificationBell } from './dashboard/notification-bell';
import { PageShell } from './dashboard/page-shell';

const DISPLAY_FONT = 'font-[family-name:var(--font-display)]';

const ROOM_TYPE_LABEL: Record<RoomType, string> = {
  SELF_CONTAIN: 'Self-contain',
  SINGLE_ROOM: 'Single room',
  FLAT: 'Flat',
};

const STATUS_STYLES: Record<LodgeStatus, { label: string; className: string }> = {
  APPROVED: { label: 'Active', className: 'bg-[#e3efe9] text-primary' },
  PENDING: { label: 'Pending approval', className: 'bg-[#fdf3dc] text-[#a16207]' },
  REJECTED: { label: 'Rejected', className: 'bg-[#fde8e4] text-[#c0392b]' },
  SUSPENDED: { label: 'Suspended', className: 'bg-[#eceae6] text-gray-600' },
};

function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
}

function formatTimeAgo(value: string): string {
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

// ---- Main component ----

export default function OwnerDashboard() {
  const user = useAuthStore((s) => s.user);
  const { isPending, isError, refetch } = useMyLodges();
  const listings = useOwnerStore((s) => s.myLodges);
  const {
    mutate: updateRooms,
    isPending: isSaving,
    variables: savingVariables,
  } = useUpdateAvailableRooms();

  const isLoading = isPending && listings.length === 0;
  const showError = isError && listings.length === 0;

  // Students only see approved lodges, so only those count as live.
  const activeLodges = listings.filter((l) => l.status === 'APPROVED');
  const activeCount = activeLodges.length;
  const pendingCount = listings.filter((l) => l.status === 'PENDING').length;
  const availableRooms = activeLodges.reduce((sum, l) => sum + l.available_rooms, 0);
  const totalReviews = listings.reduce((sum, l) => sum + l.ratingCount, 0);

  const changeRooms = (lodge: OwnerLodge, delta: number) => {
    const next = lodge.available_rooms + delta;

    if (next < 0 || next > lodge.roomCount) return;

    updateRooms(
      { id: lodge.id, availableRooms: next },
      { onError: (error) => toast.error(error.message) },
    );
  };

  const isRowSaving = (id: number) => isSaving && savingVariables?.id === id;

  return (
    <PageShell headerTitle="Dashboard">
      <div className="bg-off-white">
        {/* <DashboardHeader /> */}
        <div className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 md:py-8">
          <h1 className={`${DISPLAY_FONT} text-2xl font-bold text-black sm:text-3xl`}>
            {getGreeting()}, {user?.firstname} 👋
          </h1>
          <p className="mt-1 text-sm text-gray-600">
            Keep your lodge information up to date so students can find you.
          </p>
          <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
            <StatCard
              label="Active listings"
              value={isLoading ? '–' : activeCount}
              note={`of ${listings.length} total`}
            />
            <StatCard
              label="Available rooms"
              value={isLoading ? '–' : availableRooms}
              note="across active lodges"
            />
            <StatCard
              label="Total reviews"
              value={isLoading ? '–' : totalReviews}
              note="from students"
            />
            <StatCard
              label="Pending approval"
              value={isLoading ? '–' : pendingCount}
              note="awaiting admin"
            />
          </div>
          <section className="mt-6 overflow-hidden rounded-2xl border border-[#e8e2d9] bg-white">
            <div className="flex items-center justify-between gap-3 p-4 sm:px-6 sm:py-5">
              <h2 className={`${DISPLAY_FONT} text-lg font-bold text-black`}>My Listings</h2>
              <Link
                to="/dashboard/add-listings"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-xs font-semibold text-white sm:text-sm"
              >
                <CirclePlus className="size-4" />
                <span className="sm:hidden">Add</span>
                <span className="hidden sm:inline">Add New Lodge</span>
              </Link>
            </div>
            {isLoading ? (
              <ListingsSkeleton />
            ) : showError ? (
              <ListingsError onRetry={() => refetch()} />
            ) : listings.length === 0 ? (
              <EmptyListings />
            ) : (
              <>
                {/* Desktop / tablet table */}
                <div className="hidden overflow-x-auto border-t border-[#e8e2d9] md:block">
                  <table className="w-full min-w-[820px] text-left text-sm">
                    <thead>
                      <tr className="text-xs font-semibold text-gray-600">
                        {[
                          'Lodge',
                          'Area',
                          'Type',
                          'Price',
                          'Available',
                          'Rating',
                          'Status',
                          'Updated',
                          '',
                        ].map((h, i) => (
                          <th key={i} className="px-4 py-3 first:pl-6 last:pr-6">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {listings.map((l) => (
                        <tr key={l.id} className="border-t border-[#e8e2d9]">
                          <td className="px-4 py-4 pl-6 font-semibold text-black">{l.name}</td>
                          <td className="px-4 py-4 text-gray-600">{l.area}</td>
                          <td className="px-4 py-4 text-gray-600">{ROOM_TYPE_LABEL[l.roomType]}</td>
                          <td className="whitespace-nowrap px-4 py-4 font-semibold text-primary">
                            ₦{l.rentPerYear.toLocaleString('en-NG')}/yr
                          </td>
                          <td className="px-4 py-4">
                            <RoomStepper
                              value={l.available_rooms}
                              max={l.roomCount}
                              disabled={isRowSaving(l.id)}
                              onChange={(delta) => changeRooms(l, delta)}
                            />
                          </td>
                          <td className="px-4 py-4">
                            <Rating value={l.ratingAvg} count={l.ratingCount} />
                          </td>
                          <td className="px-4 py-4">
                            <StatusBadge status={l.status} />
                          </td>
                          <td className="px-4 py-4 text-xs text-gray-600">
                            {formatTimeAgo(l.updatedAt)}
                          </td>
                          <td className="px-4 py-4 pr-6">
                            <RowActions id={l.id} />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                {/* Mobile cards */}
                <ul className="divide-y divide-[#e8e2d9] border-t border-[#e8e2d9] md:hidden">
                  {listings.map((l) => (
                    <li key={l.id} className="flex flex-col gap-3 p-4">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="font-semibold text-black">{l.name}</p>
                          <p className="text-xs text-gray-600">
                            {l.area} · {ROOM_TYPE_LABEL[l.roomType]}
                          </p>
                        </div>
                        <StatusBadge status={l.status} />
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="font-semibold text-primary">
                          ₦{l.rentPerYear.toLocaleString('en-NG')}/yr
                        </span>
                        <Rating value={l.ratingAvg} count={l.ratingCount} />
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2 text-xs text-gray-600">
                          Available
                          <RoomStepper
                            value={l.available_rooms}
                            max={l.roomCount}
                            disabled={isRowSaving(l.id)}
                            onChange={(delta) => changeRooms(l, delta)}
                          />
                        </div>
                        <span className="text-xs text-gray-500">{formatTimeAgo(l.updatedAt)}</span>
                      </div>
                      <RowActions id={l.id} fullWidth />
                    </li>
                  ))}
                </ul>
              </>
            )}
          </section>
        </div>
      </div>
    </PageShell>
  );
}

// ---- Pieces ----

// function DashboardHeader() {
//   const user = useAuthStore((s) => s.user);
//   const initials = user
//     ? `${user.firstname?.[0] ?? ''}${user.lastname?.[0] ?? ''}`.toUpperCase()
//     : '';

//   return (
//     <header className="sticky top-0 z-20 flex h-16 items-center justify-between gap-3 border-b border-[#e8e2d9] bg-white px-4 sm:px-6">
//       <div className="flex items-center gap-2">
//         <SidebarTrigger />
//         <span className={`${DISPLAY_FONT} text-lg font-bold text-black`}>Dashboard</span>
//       </div>

//       <div className="flex items-center gap-3 sm:gap-4">
//         <NotificationBell />
//         <div className="flex items-center gap-2">
//           <div className="flex size-8 items-center justify-center rounded-full bg-primary text-xs font-bold text-white">
//             {initials}
//           </div>
//           <span className="hidden text-sm font-medium text-black sm:inline">
//             {user?.firstname} {user?.lastname}
//           </span>
//         </div>
//       </div>
//     </header>
//   );
// }

function StatCard({
  label,
  value,
  note,
  danger = false,
}: {
  label: string;
  value: number | string;
  note: string;
  danger?: boolean;
}) {
  return (
    <div className="rounded-2xl border border-[#e8e2d9] bg-white p-4 sm:p-5">
      <p className="text-[11px] font-semibold uppercase tracking-wide text-gray-600 sm:text-xs">
        {label}
      </p>
      <p
        className={`${DISPLAY_FONT} mt-1 text-3xl font-bold ${danger ? 'text-[#e8604c]' : 'text-black'}`}
      >
        {value}
      </p>
      <p className="text-xs text-gray-600">{note}</p>
    </div>
  );
}

function RoomStepper({
  value,
  max,
  disabled = false,
  onChange,
}: {
  value: number;
  max: number;
  disabled?: boolean;
  onChange: (delta: number) => void;
}) {
  const btn =
    'flex size-6 items-center justify-center rounded-md border border-[#e8e2d9] bg-off-white text-sm text-gray-600 hover:bg-[#f1ece4] disabled:opacity-40';

  return (
    <div className="inline-flex items-center gap-2">
      <button
        type="button"
        aria-label="Decrease rooms"
        className={btn}
        disabled={disabled || value === 0}
        onClick={() => onChange(-1)}
      >
        −
      </button>
      <span className="w-4 text-center text-sm font-semibold text-black">{value}</span>
      <button
        type="button"
        aria-label="Increase rooms"
        className={btn}
        disabled={disabled || value >= max}
        onClick={() => onChange(1)}
      >
        +
      </button>
    </div>
  );
}

function Rating({ value, count }: { value: number; count: number }) {
  if (count === 0) {
    return <span className="text-xs text-gray-500">No reviews</span>;
  }

  return (
    <span className="inline-flex items-center gap-1 text-sm font-semibold text-black">
      <Star className="size-3.5 fill-[#f5c842] text-[#f5c842]" />
      {value.toFixed(1)}
    </span>
  );
}

function StatusBadge({ status }: { status: LodgeStatus }) {
  const { label, className } = STATUS_STYLES[status];

  return (
    <span
      className={`inline-block whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-semibold ${className}`}
    >
      {label}
    </span>
  );
}

function RowActions({ id, fullWidth = false }: { id: number; fullWidth?: boolean }) {
  const base =
    'inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#e8e2d9] bg-off-white px-3 py-1.5 text-xs font-semibold';

  return (
    <div className={`flex gap-2 ${fullWidth ? '[&>*]:flex-1' : ''}`}>
      <Link
        to="/dashboard/edit-listings/$lodgeId"
        params={{ lodgeId: String(id) }}
        className={`${base} text-primary`}
      >
        <SquarePen className="size-3.5" />
        Edit
      </Link>
      <Link
        to="/lodges/$lodgeId"
        params={{ lodgeId: String(id) }}
        className={`${base} text-gray-600`}
      >
        <Eye className="size-3.5" />
        View
      </Link>
    </div>
  );
}

function ListingsSkeleton() {
  return (
    <div className="divide-y divide-[#e8e2d9] border-t border-[#e8e2d9]" aria-busy="true">
      {Array.from({ length: 3 }).map((_, index) => (
        <div key={index} className="flex animate-pulse items-center gap-4 px-4 py-5 sm:px-6">
          <div className="h-4 w-40 rounded bg-black/10" />
          <div className="hidden h-4 w-20 rounded bg-black/10 md:block" />
          <div className="hidden h-4 w-24 rounded bg-black/10 md:block" />
          <div className="ml-auto h-6 w-24 rounded-full bg-black/10" />
        </div>
      ))}
    </div>
  );
}

function ListingsError({ onRetry }: { onRetry: () => void }) {
  return (
    <div className="border-t border-[#e8e2d9] px-4 py-12 text-center">
      <p className="mb-3 text-sm text-gray-600">We couldn’t load your lodges.</p>
      <button
        type="button"
        onClick={onRetry}
        className="text-sm font-medium text-primary underline underline-offset-4 hover:no-underline"
      >
        Retry
      </button>
    </div>
  );
}

function EmptyListings() {
  return (
    <div className="flex flex-col items-center border-t border-[#e8e2d9] px-4 py-14 text-center">
      <h3 className={`${DISPLAY_FONT} text-lg font-bold text-black`}>No lodges yet</h3>
      <p className="mt-1 max-w-sm text-sm text-gray-600">
        Add your first lodge. It will go live once an admin approves it.
      </p>
      <Link
        to="/dashboard/add-listings"
        className="mt-4 inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-white"
      >
        <CirclePlus className="size-4" />
        Add New Lodge
      </Link>
    </div>
  );
}
