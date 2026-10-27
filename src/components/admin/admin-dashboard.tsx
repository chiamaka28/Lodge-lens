import { Link } from '@tanstack/react-router';
import { Check, Eye, X } from 'lucide-react';
import { toast } from 'sonner';
import { useAdminOverview, useUpdateLodgeStatus } from '@/hooks/use-admin';
import type { AdminLodge, LodgeStatus } from '@/types/admin';
import { PageShell } from '@/components/dashboard/page-shell';
import { CARD, DISPLAY_FONT } from '@/components/dashboard/shared';
import { useAuthStore } from '@/stores/authStore';
import { ACT_APPROVE, ACT_DANGER, ACT_VIEW, ErrorBlock, LoadingBlock, StatCard } from './shared';

const ROOM_TYPE_LABEL = {
  SELF_CONTAIN: 'Self-contain',
  SINGLE_ROOM: 'Single room',
  FLAT: 'Flat',
} as const;

function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
}

function formatDate(value: string) {
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? ''
    : date.toLocaleDateString('en-NG', { month: 'short', day: 'numeric', year: 'numeric' });
}

export default function AdminDashboard() {
  const user = useAuthStore((s) => s.user);
  const { data, isLoading, isError, error, refetch } = useAdminOverview();
  const { mutate: changeStatus, isPending, variables } = useUpdateLodgeStatus();

  const decide = (lodge: AdminLodge, status: LodgeStatus, message: string) => {
    changeStatus(
      { lodgeId: lodge.id, status },
      {
        onSuccess: () => toast.success(`${lodge.name} ${message}`),
        onError: (err) => toast.error(err.message),
      },
    );
  };

  const metrics = data?.data.metrics;
  const pending = data?.data.pendingLodges ?? [];

  return (
    <PageShell headerTitle="Dashboard">
      <h1 className={`${DISPLAY_FONT} text-2xl font-bold text-black sm:text-3xl`}>
        {getGreeting()}, {user?.firstname ?? 'Admin'} 👋
      </h1>
      <p className="mt-1 text-sm text-gray-600">
        Manage and monitor the LodgeLens accommodation platform.
      </p>

      {isLoading && <LoadingBlock />}
      {isError && <ErrorBlock message={error.message} onRetry={() => refetch()} />}

      {metrics && (
        <>
          <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
            <StatCard label="Total lodges" value={metrics.totalLodges} note="on the platform" />
            <StatCard
              label="Pending approvals"
              value={metrics.pendingLodges}
              note="awaiting review"
              danger={metrics.pendingLodges > 0}
            />
            <StatCard
              label="Registered owners"
              value={metrics.totalOwners}
              note={`${metrics.totalActiveOwners} active`}
            />
            <StatCard
              label="Approved lodges"
              value={metrics.totalApprovedLodges}
              note="visible to students"
            />
          </div>

          <section className={`${CARD} mt-6 overflow-hidden`}>
            <div className="flex items-center justify-between gap-3 p-4 sm:px-6 sm:py-5">
              <h2
                className={`${DISPLAY_FONT} flex items-center gap-2 text-base font-bold text-black`}
              >
                Pending Lodge Approvals
                {metrics.pendingLodges > 0 && (
                  <span className="flex size-5 items-center justify-center rounded-full bg-[#e8604c] text-[11px] font-bold text-white">
                    {metrics.pendingLodges}
                  </span>
                )}
              </h2>
              <Link
                to="/admin/lodges"
                className="text-xs font-medium text-primary underline underline-offset-2"
              >
                View all listings
              </Link>
            </div>

            {pending.length === 0 ? (
              <p className="border-t border-[#e8e2d9] p-8 text-center text-sm text-gray-600">
                Nothing waiting for approval.
              </p>
            ) : (
              <ul className="divide-y divide-[#e8e2d9] border-t border-[#e8e2d9]">
                {pending.map((l) => (
                  <li
                    key={l.id}
                    className="flex flex-col gap-3 p-4 sm:px-6 md:flex-row md:items-center md:justify-between"
                  >
                    <div className="flex items-center gap-4">
                      <img
                        src={l.images[0] ?? '/lodge-2.jpg'}
                        alt={l.name}
                        className="h-[72px] w-24 shrink-0 rounded-xl bg-gray-200 object-cover"
                      />
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-black">{l.name}</p>
                        <p className="text-xs text-gray-600">
                          {l.contactName} · {l.area} · {ROOM_TYPE_LABEL[l.roomType]} · ₦
                          {l.rentPerYear.toLocaleString('en-NG')}/yr
                        </p>
                        <p className="mt-1 text-xs text-gray-500 md:hidden">
                          Submitted {formatDate(l.createdAt)}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-col gap-2 md:items-end">
                      <p className="hidden text-xs text-gray-600 md:block">
                        Submitted {formatDate(l.createdAt)}
                      </p>
                      <div className="flex gap-2 [&>*]:flex-1 md:[&>*]:flex-none">
                        <Link
                          to="/lodges/$lodgeId"
                          params={{ lodgeId: String(l.id) }}
                          className={ACT_VIEW}
                        >
                          <Eye className="size-3.5" />
                          View
                        </Link>

                        {(() => {
                          const busy = isPending && variables?.lodgeId === l.id;
                          return (
                            <>
                              <button
                                type="button"
                                disabled={busy}
                                className={ACT_APPROVE}
                                onClick={() => decide(l, 'APPROVED', 'approved')}
                              >
                                <Check className="size-3.5" />
                                {busy && variables?.status === 'APPROVED' ? 'Saving...' : 'Approve'}
                              </button>
                              <button
                                type="button"
                                disabled={busy}
                                className={ACT_DANGER}
                                onClick={() => decide(l, 'REJECTED', 'rejected')}
                              >
                                <X className="size-3.5" />
                                {busy && variables?.status === 'REJECTED' ? 'Saving...' : 'Reject'}
                              </button>
                            </>
                          );
                        })()}
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </>
      )}
    </PageShell>
  );
}
