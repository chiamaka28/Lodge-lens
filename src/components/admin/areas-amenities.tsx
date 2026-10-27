import * as React from 'react';
import { Check, Plus, SquarePen, Trash2, X } from 'lucide-react';
import { toast } from 'sonner';

import { PageShell } from '@/components/dashboard/page-shell';
import { CARD, DISPLAY_FONT, INPUT } from '@/components/dashboard/shared';
import {
  useAdminAmenities,
  useCreateAmenity,
  useDeleteAmenity,
  useUpdateAmenity,
} from '@/hooks/use-admin';
import { useAdminStore } from '@/stores/adminStores';
import type { AdminAmenity } from '@/types/admin';
import { ErrorBlock, LoadingBlock } from './shared';

const ICON_BTN =
  'flex size-8 items-center justify-center rounded-full transition-opacity hover:opacity-90 disabled:opacity-60';

export default function Amenities() {
  const { isLoading, isError, error, refetch } = useAdminAmenities();
  const amenities = useAdminStore((s) => s.amenities);

  const { mutate: create, isPending: creating } = useCreateAmenity();
  const { mutate: update, isPending: updating } = useUpdateAmenity();
  const { mutate: remove, isPending: removing, variables: removingId } = useDeleteAmenity();

  const [name, setName] = React.useState('');
  const [editingId, setEditingId] = React.useState<number | null>(null);
  const [editName, setEditName] = React.useState('');

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = name.trim();

    if (!cleanName) {
      toast.error('Enter an amenity name');
      return;
    }
    if (amenities.some((a) => a.name.toLowerCase() === cleanName.toLowerCase())) {
      toast.error('That amenity already exists');
      return;
    }

    create(
      { name: cleanName, icon: '' }, // icon is not used in the UI, so send an empty string
      {
        onSuccess: () => {
          toast.success(`${cleanName} added`);
          setName('');
        },
        onError: (err) => toast.error(err.message),
      },
    );
  };

  const startEdit = (amenity: AdminAmenity) => {
    setEditingId(amenity.id);
    setEditName(amenity.name);
  };

  const saveEdit = (amenity: AdminAmenity) => {
    const cleanName = editName.trim();

    if (!cleanName) {
      toast.error('Enter an amenity name');
      return;
    }
    if (cleanName === amenity.name) {
      setEditingId(null);
      return;
    }

    update(
      { amenityId: amenity.id, amenity: { name: cleanName } },
      {
        onSuccess: () => {
          toast.success('Amenity updated');
          setEditingId(null);
        },
        onError: (err) => toast.error(err.message),
      },
    );
  };

  const handleRemove = (amenity: AdminAmenity) => {
    if (!window.confirm(`Remove "${amenity.name}"?`)) return;

    remove(amenity.id, {
      onSuccess: () => toast.success(`${amenity.name} removed`),
      // e.g. "This amenity is assigned to one or more lodges and cannot be deleted"
      onError: (err) => toast.error(err.message),
    });
  };

  return (
    <PageShell headerTitle="Amenities" narrow>
      <h1 className={`${DISPLAY_FONT} text-2xl font-bold text-black sm:text-3xl`}>Amenities</h1>
      <p className="mt-1 text-sm text-gray-600">
        Manage the amenities owners can choose when listing a lodge.
      </p>

      {isLoading && amenities.length === 0 && <LoadingBlock />}
      {isError && <ErrorBlock message={error.message} onRetry={() => refetch()} />}

      <section className={`${CARD} mt-6 p-4 sm:p-6`}>
        <h2 className={`${DISPLAY_FONT} text-base font-bold text-black`}>
          Amenities{' '}
          {amenities.length > 0 && <span className="text-gray-500">({amenities.length})</span>}
        </h2>

        {!isLoading && !isError && amenities.length === 0 && (
          <p className="mt-4 text-sm text-gray-600">No amenities yet. Add the first one below.</p>
        )}

        <ul className="mt-4 grid gap-2.5 md:grid-cols-2">
          {amenities.map((a) => {
            const isEditing = editingId === a.id;
            const removingThis = removing && removingId === a.id;

            return (
              <li
                key={a.id}
                className="flex items-center justify-between gap-3 rounded-xl border border-[#e8e2d9] bg-off-white px-4 py-2.5"
              >
                {isEditing ? (
                  <>
                    <input
                      autoFocus
                      value={editName}
                      onChange={(e) => setEditName(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') saveEdit(a);
                        if (e.key === 'Escape') setEditingId(null);
                      }}
                      className={`${INPUT} !py-1.5`}
                      aria-label={`Rename ${a.name}`}
                    />
                    <div className="flex shrink-0 gap-1.5">
                      <button
                        type="button"
                        aria-label="Save"
                        disabled={updating}
                        onClick={() => saveEdit(a)}
                        className={`${ICON_BTN} bg-primary text-white`}
                      >
                        <Check className="size-4" />
                      </button>
                      <button
                        type="button"
                        aria-label="Cancel"
                        onClick={() => setEditingId(null)}
                        className={`${ICON_BTN} border border-[#e8e2d9] bg-white text-gray-600`}
                      >
                        <X className="size-4" />
                      </button>
                    </div>
                  </>
                ) : (
                  <>
                    <span className="min-w-0 truncate text-sm text-black">{a.name}</span>
                    <div className="flex shrink-0 gap-1.5">
                      <button
                        type="button"
                        aria-label={`Edit ${a.name}`}
                        onClick={() => startEdit(a)}
                        className={`${ICON_BTN} border border-[#e8e2d9] bg-white text-gray-600`}
                      >
                        <SquarePen className="size-4" />
                      </button>
                      <button
                        type="button"
                        aria-label={`Remove ${a.name}`}
                        disabled={removingThis}
                        onClick={() => handleRemove(a)}
                        className={`${ICON_BTN} bg-[#e8604c] text-white`}
                      >
                        <Trash2 className="size-4" />
                      </button>
                    </div>
                  </>
                )}
              </li>
            );
          })}
        </ul>

        <form onSubmit={handleAdd} className="mt-4 flex gap-2">
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Add new amenity..."
            className={INPUT}
            aria-label="New amenity name"
          />
          <button
            type="submit"
            disabled={creating}
            aria-label="Add amenity"
            className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary text-white hover:opacity-90 disabled:opacity-60"
          >
            <Plus className="size-5" />
          </button>
        </form>
      </section>
    </PageShell>
  );
}
