import * as React from 'react';
import { toast } from 'sonner';

import { PageShell } from '@/components/dashboard/page-shell';
import { CARD, DISPLAY_FONT } from '@/components/dashboard/shared';
import { useAdminOwners, useUpdateOwnerStatus } from '@/hooks/use-admin';
import { useAdminStore } from '@/stores/adminStores';
import type { AdminOwner, OwnerStatus } from '@/types/admin';
import { ACT_APPROVE, ACT_VIEW, ACT_WARN, Badge, ErrorBlock, LoadingBlock } from './shared';

const LIMIT = 10;

const BADGE: Record<OwnerStatus, { tone: 'green' | 'yellow' | 'red'; label: string }> = {
  APPROVED: { tone: 'green', label: 'Active' },
  PENDING: { tone: 'yellow', label: 'Pending' },
  SUSPENDED: { tone: 'red', label: 'Suspended' },
};

export default function Owners() {
  const [page, setPage] = React.useState(1);
  const { isLoading, isError, error, refetch, isPlaceholderData } = useAdminOwners(page, LIMIT);
  const owners = useAdminStore((s) => s.owners);
  const pagination = useAdminStore((s) => s.ownersPagination);
  const { mutate: changeStatus, isPending, variables } = useUpdateOwnerStatus();

  const update = (owner: AdminOwner, status: OwnerStatus, verb: string) => {
    changeStatus(
      { ownerId: owner.id, status },
      {
        onSuccess: () => toast.success(`${owner.firstname} ${owner.lastname} ${verb}`),
        onError: (err) => toast.error(err.message),
      },
    );
  };

  const action = (o: AdminOwner) => {
    const busy = isPending && variables?.ownerId === o.id;

    if (o.status === 'APPROVED') {
      return (
        <button
          type="button"
          disabled={busy}
          className={ACT_WARN}
          onClick={() => update(o, 'SUSPENDED', 'suspended')}
        >
          {busy ? 'Saving...' : 'Suspend'}
        </button>
      );
    }

    return (
      <button
        type="button"
        disabled={busy}
        className={ACT_APPROVE}
        onClick={() => update(o, 'APPROVED', o.status === 'PENDING' ? 'approved' : 'reactivated')}
      >
        {busy ? 'Saving...' : 'Activate'}
      </button>
    );
  };

  return (
    <PageShell headerTitle="Owners">
      <h1 className={`${DISPLAY_FONT} text-2xl font-bold text-black sm:text-3xl`}>Owners</h1>
      <p className="mt-1 text-sm text-gray-600">Manage registered lodge owners on LodgeLens.</p>

      {isLoading && owners.length === 0 && <LoadingBlock />}
      {isError && <ErrorBlock message={error.message} onRetry={() => refetch()} />}

      {!isLoading && !isError && owners.length === 0 && (
        <p className={`${CARD} mt-6 p-8 text-center text-sm text-gray-600`}>
          No owners registered yet.
        </p>
      )}

      {owners.length > 0 && (
        <div className={isPlaceholderData ? 'opacity-60 transition-opacity' : ''}>
          {/* Table: md and up */}
          <div className={`${CARD} mt-6 hidden overflow-x-auto md:block`}>
            <table className="w-full min-w-[680px] text-left text-sm">
              <thead>
                <tr className="text-xs font-semibold text-gray-600">
                  {['Owner', 'Email', 'Listings', 'Active', 'Status', 'Actions'].map((h) => (
                    <th key={h} className="px-4 py-3.5 first:pl-6 last:pr-6">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {owners.map((o) => (
                  <tr key={o.id} className="border-t border-[#e8e2d9]">
                    <td className="px-4 py-4 pl-6 font-semibold text-black">
                      {o.firstname} {o.lastname}
                    </td>
                    <td className="px-4 py-4 text-xs text-gray-600">{o.email}</td>
                    <td className="px-4 py-4 text-gray-600">{o.listings}</td>
                    <td className="px-4 py-4 font-semibold text-primary">{o.activeListings}</td>
                    <td className="px-4 py-4">
                      <Badge tone={BADGE[o.status].tone}>{BADGE[o.status].label}</Badge>
                    </td>
                    <td className="px-4 py-4 pr-6">{action(o)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Cards: below md */}
          <ul className="mt-6 flex flex-col gap-3 md:hidden">
            {owners.map((o) => (
              <li key={o.id} className={`${CARD} flex flex-col gap-3 p-4`}>
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="font-bold text-black">
                      {o.firstname} {o.lastname}
                    </p>
                    <p className="truncate text-xs text-gray-600">{o.email}</p>
                  </div>
                  <Badge tone={BADGE[o.status].tone}>{BADGE[o.status].label}</Badge>
                </div>
                <p className="text-xs text-gray-600">
                  {o.listings} listing{o.listings !== 1 && 's'} · {o.activeListings} active
                </p>
                <div className="[&>*]:w-full">{action(o)}</div>
              </li>
            ))}
          </ul>
        </div>
      )}

      {pagination && pagination.totalPages > 1 && (
        <div className="mt-5 flex items-center justify-between gap-3">
          <p className="text-xs text-gray-600">
            Page {pagination.page} of {pagination.totalPages} · {pagination.total} owners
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
