import * as React from 'react';
import { Link, useNavigate } from '@tanstack/react-router';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { Camera, ChevronLeft, X } from 'lucide-react';
import { toast } from 'sonner';
import { z } from 'zod';
import { MapPicker } from './map-picker';
import { useAuthStore } from '@/stores/authStore';
import { useLodge } from '@/hooks/use-lodge';
import { useAmenities, useCreateLodge, useUpdateLodge } from '@/hooks/use-owner';
import type { LodgeDetail, RoomType } from '@/types/lodge';
import type { CreateLodgeRequest } from '@/types/owner';
import { PageShell } from './page-shell';
import { BTN_OUTLINE, BTN_PRIMARY, CARD, DISPLAY_FONT, INPUT } from './shared';

// Replace this with data from your API when you add areas to the backend.
const AREAS = ['Odim', 'Hilltop', 'Behind Flat', 'Odenigwe'];

const MAX_PHOTOS = 6;

// Must match the backend: 0801 234 5678 or +2348012345678, spaces ignored.
const PHONE_PATTERN = /^(\+?\d{7,15}|0\d{10})$/;

const isInt = (v: string, min: number) => /^\d+$/.test(v.trim()) && Number(v) >= min;

const coord = (label: string, min: number, max: number) =>
  z
    .string()
    .trim()
    .min(1, 'Tap the map to drop a pin on your lodge')
    .refine(
      (v) => !Number.isNaN(Number(v)) && Number(v) >= min && Number(v) <= max,
      `${label} must be a number between ${min} and ${max}`,
    );

const LodgeSchema = z
  .object({
    name: z.string().trim().min(3, 'Enter the lodge name').max(100),
    area: z.string().min(1, 'Select an area'),
    description: z
      .string()
      .trim()
      .min(20, 'Write at least 20 characters')
      .max(1000, 'At most 1,000 characters'),
    latitude: coord('Latitude', -90, 90),
    longitude: coord('Longitude', -180, 180),
    roomType: z.string().min(1, 'Select a room type'),
    rentPerYear: z.string().refine((v) => isInt(v, 1), 'Enter the yearly rent in naira'),
    availableRooms: z.string().refine((v) => isInt(v, 0), 'Enter a whole number'),
    totalRooms: z.string().refine((v) => isInt(v, 1), 'Enter a whole number'),
    amenities: z.array(z.string()),
    contactName: z.string().trim().min(2, 'Enter a contact name').max(100),
    contactPhone: z
      .string()
      .trim()
      .refine((v) => PHONE_PATTERN.test(v.replace(/\s+/g, '')), 'Enter a valid phone number'),
    contactEmail: z
      .string()
      .trim()
      .refine((v) => v === '' || z.string().email().safeParse(v).success, 'Enter a valid email'),
  })
  .refine((d) => Number(d.availableRooms) <= Number(d.totalRooms), {
    path: ['availableRooms'],
    message: 'Cannot be more than total rooms',
  });

type LodgeForm = z.infer<typeof LodgeSchema>;
type LodgeFields = Omit<CreateLodgeRequest, 'images'>;

/** Turns the form's text values into the numbers and ids the backend expects. */
function toLodgeFields(values: LodgeForm): LodgeFields {
  return {
    name: values.name,
    description: values.description,
    roomType: values.roomType as RoomType,
    roomCount: Number(values.totalRooms),
    availableRooms: Number(values.availableRooms),
    rentPerYear: Number(values.rentPerYear),
    area: values.area,
    amenityIds: values.amenities.map(Number),
    latitude: Number(values.latitude),
    longitude: Number(values.longitude),
    contactName: values.contactName,
    contactPhone: values.contactPhone.replace(/\s+/g, ''),
    contactEmail: values.contactEmail || undefined,
  };
}

/**
 * Only fields that really changed are sent. The backend re-embeds a lodge when
 * its name, description, room type, area or amenities are in the request, and
 * recalculates distances when the coordinates are, so unchanged fields are left out.
 */
function diffLodge(lodge: LodgeDetail, next: LodgeFields): Partial<LodgeFields> {
  const changes: Partial<LodgeFields> = {};

  if (next.name !== lodge.name) changes.name = next.name;
  if (next.description !== lodge.description) changes.description = next.description;
  if (next.roomType !== lodge.roomType) changes.roomType = next.roomType;
  if (next.area !== lodge.area) changes.area = next.area;
  if (next.rentPerYear !== lodge.rentPerYear) changes.rentPerYear = next.rentPerYear;
  if (next.roomCount !== lodge.roomCount) changes.roomCount = next.roomCount;
  if (next.availableRooms !== lodge.availableRooms) {
    changes.availableRooms = next.availableRooms;
  }

  if (next.latitude !== lodge.latitude || next.longitude !== lodge.longitude) {
    changes.latitude = next.latitude;
    changes.longitude = next.longitude;
  }

  if (next.contactName !== lodge.contactName) changes.contactName = next.contactName;
  if (next.contactPhone !== lodge.contactPhone) changes.contactPhone = next.contactPhone;
  if ((next.contactEmail ?? '') !== (lodge.contactEmail ?? '')) {
    changes.contactEmail = next.contactEmail ?? '';
  }

  const before = lodge.amenities.map((a) => a.id).sort((a, b) => a - b);
  const after = [...next.amenityIds].sort((a, b) => a - b);

  if (before.length !== after.length || before.some((id, i) => id !== after[i])) {
    changes.amenityIds = next.amenityIds;
  }

  return changes;
}

interface AddLodgeProps {
  /** Pass the id of an existing lodge to edit it; leave out to add a new one. */
  lodgeId?: number;
}

export default function AddLodge({ lodgeId }: AddLodgeProps) {
  const isEdit = lodgeId !== undefined;
  const { data, isPending, isError, refetch } = useLodge(lodgeId);

  if (!isEdit) {
    return <LodgeFormPage />;
  }

  if (isPending) {
    return (
      <PageShell headerTitle="Edit Lodge" narrow>
        <div className="flex flex-col gap-5" aria-busy="true">
          {[0, 1, 2].map((i) => (
            <div key={i} className={`${CARD} animate-pulse p-6`}>
              <div className="h-5 w-48 rounded bg-black/10" />
              <div className="mt-4 h-10 rounded-xl bg-black/10" />
              <div className="mt-3 h-10 rounded-xl bg-black/10" />
            </div>
          ))}
        </div>
      </PageShell>
    );
  }

  if (isError || !data) {
    return (
      <PageShell headerTitle="Edit Lodge" narrow>
        <div className={`${CARD} p-8 text-center`}>
          <p className="mb-3 text-sm text-gray-600">We couldn’t load this listing.</p>
          <div className="flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => refetch()}
              className="text-sm font-medium text-primary underline underline-offset-4 hover:no-underline"
            >
              Retry
            </button>
            <Link
              to="/dashboard/listings"
              className="text-sm font-medium text-primary underline underline-offset-4 hover:no-underline"
            >
              Back to listings
            </Link>
          </div>
        </div>
      </PageShell>
    );
  }

  // The key rebuilds the form if a different lodge is opened.
  return <LodgeFormPage key={data.data.id} lodge={data.data} />;
}

function LodgeFormPage({ lodge }: { lodge?: LodgeDetail }) {
  const isEdit = lodge !== undefined;
  const navigate = useNavigate();
  const user = useAuthStore((s) => s.user);

  const [existingImages, setExistingImages] = React.useState<string[]>(lodge?.images ?? []);
  const [photos, setPhotos] = React.useState<File[]>([]);
  const [photoError, setPhotoError] = React.useState<string | null>(null);

  const {
    data: amenityData,
    isPending: amenitiesLoading,
    isError: amenitiesError,
    refetch: refetchAmenities,
  } = useAmenities();
  const amenities = amenityData?.data ?? [];

  const { mutate: createLodge, isPending: isCreating } = useCreateLodge();
  const { mutate: updateLodge, isPending: isUpdating } = useUpdateLodge();
  const isSaving = isCreating || isUpdating;

  // A lodge created earlier may have an area that isn't in the list.
  const areaOptions = lodge && !AREAS.includes(lodge.area) ? [lodge.area, ...AREAS] : AREAS;

  const {
    register,
    setValue,
    watch,
    handleSubmit,
    formState: { errors },
  } = useForm<LodgeForm>({
    resolver: zodResolver(LodgeSchema),
    defaultValues: lodge
      ? {
          name: lodge.name,
          area: lodge.area,
          description: lodge.description,
          latitude: lodge.latitude !== null ? String(lodge.latitude) : '',
          longitude: lodge.longitude !== null ? String(lodge.longitude) : '',
          roomType: lodge.roomType,
          rentPerYear: String(lodge.rentPerYear),
          availableRooms: String(lodge.availableRooms),
          totalRooms: String(lodge.roomCount),
          amenities: lodge.amenities.map((a) => String(a.id)),
          contactName: lodge.contactName,
          contactPhone: lodge.contactPhone,
          contactEmail: lodge.contactEmail ?? '',
        }
      : {
          name: '',
          area: '',
          description: '',
          latitude: '',
          longitude: '',
          roomType: '',
          rentPerYear: '',
          availableRooms: '',
          totalRooms: '',
          amenities: [],
          contactName: user ? `${user.firstname} ${user.lastname}` : '',
          contactPhone: '',
          contactEmail: user?.email ?? '',
        },
  });

  const toCoord = (value: string, limit: number) => {
    const n = Number(value);
    return value.trim() !== '' && Number.isFinite(n) && Math.abs(n) <= limit ? n : null;
  };

  const latitude = toCoord(watch('latitude'), 90);
  const longitude = toCoord(watch('longitude'), 180);

  const handlePick = (lat: number, lng: number) => {
    setValue('latitude', lat.toFixed(6), { shouldValidate: true, shouldDirty: true });
    setValue('longitude', lng.toFixed(6), { shouldValidate: true, shouldDirty: true });
  };

  const previews = React.useMemo(() => photos.map((file) => URL.createObjectURL(file)), [photos]);
  React.useEffect(() => () => previews.forEach((url) => URL.revokeObjectURL(url)), [previews]);

  const totalPhotos = existingImages.length + photos.length;

  const addPhotos = (e: React.ChangeEvent<HTMLInputElement>) => {
    const picked = Array.from(e.target.files ?? []);
    const room = Math.max(0, MAX_PHOTOS - existingImages.length);

    setPhotos((prev) => [...prev, ...picked].slice(0, room));
    setPhotoError(null);
    e.target.value = '';
  };

  const onSubmit = (values: LodgeForm) => {
    if (totalPhotos === 0) {
      setPhotoError('Add at least one photo of your lodge.');
      return;
    }

    const fields = toLodgeFields(values);

    if (!lodge) {
      createLodge(
        { lodge: fields, files: photos },
        {
          onSuccess: () => {
            toast.success('Lodge submitted for approval');
            navigate({ to: '/dashboard/listings' });
          },
          onError: (error: Error) => toast.error(error.message),
        },
      );
      return;
    }

    const changes = diffLodge(lodge, fields);

    const photosChanged =
      photos.length > 0 ||
      existingImages.length !== lodge.images.length ||
      existingImages.some((url, i) => url !== lodge.images[i]);

    if (Object.keys(changes).length === 0 && !photosChanged) {
      toast('There are no changes to save.');
      return;
    }

    updateLodge(
      {
        id: lodge.id,
        changes,
        photos: photosChanged ? { keep: existingImages, add: photos } : undefined,
      },
      {
        onSuccess: () => {
          toast.success('Listing updated');
          navigate({ to: '/dashboard/listings' });
        },
        onError: (error: Error) => toast.error(error.message),
      },
    );
  };

  return (
    <PageShell headerTitle={isEdit ? 'Edit Lodge' : 'Add Lodge'} narrow>
      <div className="flex items-start gap-3">
        <Link
          to="/dashboard/listings"
          aria-label="Back to listings"
          className="mt-1 flex size-9 shrink-0 items-center justify-center rounded-xl border border-[#e8e2d9] bg-white text-gray-600"
        >
          <ChevronLeft className="size-4" />
        </Link>
        <div>
          <h1 className={`${DISPLAY_FONT} text-2xl font-bold text-black sm:text-3xl`}>
            {isEdit ? 'Edit Lodge' : 'Add New Lodge'}
          </h1>
          <p className="mt-1 text-sm text-gray-600">
            {isEdit
              ? 'Update your lodge details, then save your changes.'
              : 'Fill in your lodge details. It will go live after admin approval.'}
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="mt-6 flex flex-col gap-5" noValidate>
        <Section title="1. Basic Information">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Lodge Name" error={errors.name?.message}>
              <input className={INPUT} placeholder="e.g. Peace Court Lodge" {...register('name')} />
            </Field>
            <Field label="Area" error={errors.area?.message}>
              <select className={INPUT} {...register('area')}>
                <option value="">Select area...</option>
                {areaOptions.map((a) => (
                  <option key={a} value={a}>
                    {a}
                  </option>
                ))}
              </select>
            </Field>
          </div>
          <Field
            label="Description"
            hint="Describe the lodge honestly. Students will read this."
            error={errors.description?.message}
          >
            <textarea
              rows={4}
              className={INPUT}
              placeholder="Spacious self-contain rooms with 24/7 water, prepaid meters, and a gated compound..."
              {...register('description')}
            />
          </Field>
        </Section>

        <Section title="2. Location">
          <div className="grid items-start gap-4 sm:grid-cols-2">
            <Field
              label="Latitude"
              hint="For distance calculation from UNN"
              error={errors.latitude?.message}
            >
              <input
                className={INPUT}
                inputMode="decimal"
                placeholder="e.g. 6.8634"
                {...register('latitude')}
              />
            </Field>
            <Field
              label="Longitude"
              hint="Filled in when you tap the map"
              error={errors.longitude?.message}
            >
              <input
                className={INPUT}
                inputMode="decimal"
                placeholder="e.g. 7.3867"
                {...register('longitude')}
              />
            </Field>
          </div>
          <MapPicker latitude={latitude} longitude={longitude} onChange={handlePick} />
        </Section>

        <Section title="3. Accommodation Details">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Room Type" error={errors.roomType?.message}>
              <select className={INPUT} {...register('roomType')}>
                <option value="">Select type...</option>
                <option value="SELF_CONTAIN">Self-contain</option>
                <option value="SINGLE_ROOM">Single room</option>
                <option value="FLAT">Flat</option>
              </select>
            </Field>
            <Field label="Price Per Year (₦)" error={errors.rentPerYear?.message}>
              <input
                className={INPUT}
                inputMode="numeric"
                placeholder="e.g. 38000"
                {...register('rentPerYear')}
              />
            </Field>
            <Field
              label="Available Rooms"
              hint="Update this regularly"
              error={errors.availableRooms?.message}
            >
              <input
                className={INPUT}
                inputMode="numeric"
                placeholder="e.g. 3"
                {...register('availableRooms')}
              />
            </Field>
            <Field label="Total Rooms" error={errors.totalRooms?.message}>
              <input
                className={INPUT}
                inputMode="numeric"
                placeholder="e.g. 8"
                {...register('totalRooms')}
              />
            </Field>
          </div>
          <p className="flex gap-3 rounded-xl border border-[#d8e5de] bg-[#eef4f1] p-3 text-xs text-gray-700">
            <span>💡</span>
            <span>
              Keeping <strong className="text-primary">Available Rooms</strong> accurate is the most
              important thing you can do. Students filter by availability and out-of-date info leads
              to wasted visits.
            </span>
          </p>
        </Section>

        <Section title="4. Amenities">
          {amenitiesLoading ? (
            <div
              className="grid grid-cols-1 gap-3 min-[420px]:grid-cols-2 md:grid-cols-3"
              aria-busy="true"
            >
              {Array.from({ length: 9 }).map((_, i) => (
                <div key={i} className="h-5 w-32 animate-pulse rounded bg-black/10" />
              ))}
            </div>
          ) : amenitiesError ? (
            <p className="text-sm text-gray-600">
              We couldn’t load the amenities.{' '}
              <button
                type="button"
                onClick={() => refetchAmenities()}
                className="font-medium text-primary underline underline-offset-4 hover:no-underline"
              >
                Retry
              </button>
            </p>
          ) : amenities.length === 0 ? (
            <p className="text-sm text-gray-600">No amenities are available yet.</p>
          ) : (
            <div className="grid grid-cols-1 gap-3 min-[420px]:grid-cols-2 md:grid-cols-3">
              {amenities.map((a) => (
                <label
                  key={a.id}
                  className="flex cursor-pointer items-center gap-3 text-sm text-gray-800"
                >
                  <input
                    type="checkbox"
                    value={String(a.id)}
                    className="size-4 rounded border-[#D4C9B2] accent-[#054d3b]"
                    {...register('amenities')}
                  />
                  {a.name}
                </label>
              ))}
            </div>
          )}
        </Section>

        <Section title="5. Photos">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {existingImages.map((src, i) => (
              <div
                key={src}
                className="relative aspect-[4/3] overflow-hidden rounded-xl border border-[#e8e2d9]"
              >
                <img
                  src={src}
                  alt={`Current lodge photo ${i + 1}`}
                  className="size-full object-cover"
                />
                <button
                  type="button"
                  aria-label="Remove photo"
                  onClick={() => setExistingImages((prev) => prev.filter((_, idx) => idx !== i))}
                  className="absolute right-2 top-2 flex size-6 items-center justify-center rounded-full bg-black/60 text-white"
                >
                  <X className="size-3.5" />
                </button>
              </div>
            ))}
            {previews.map((src, i) => (
              <div
                key={src}
                className="relative aspect-[4/3] overflow-hidden rounded-xl border border-[#e8e2d9]"
              >
                <img
                  src={src}
                  alt={`New lodge photo ${i + 1}`}
                  className="size-full object-cover"
                />
                <button
                  type="button"
                  aria-label="Remove photo"
                  onClick={() => setPhotos((prev) => prev.filter((_, idx) => idx !== i))}
                  className="absolute right-2 top-2 flex size-6 items-center justify-center rounded-full bg-black/60 text-white"
                >
                  <X className="size-3.5" />
                </button>
              </div>
            ))}
            {totalPhotos < MAX_PHOTOS && (
              <label className="flex aspect-[4/3] cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-[#D4C9B2] bg-off-white text-xs text-gray-600">
                <Camera className="size-5" />
                Add photo
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  multiple
                  className="sr-only"
                  onChange={addPhotos}
                />
              </label>
            )}
          </div>
          {photoError && <p className="text-xs text-[#c0392b]">{photoError}</p>}
          <p className="text-xs text-gray-600">
            Upload clear, well-lit photos (up to {MAX_PHOTOS}, JPG, PNG or WebP, 5 MB each).
            Listings with photos get 3x more views.
          </p>
        </Section>

        <Section title="6. Contact Information">
          <div className="grid gap-4 md:grid-cols-3">
            <Field label="Owner / Manager Name" error={errors.contactName?.message}>
              <input className={INPUT} {...register('contactName')} />
            </Field>
            <Field label="Phone Number" error={errors.contactPhone?.message}>
              <input
                className={INPUT}
                inputMode="tel"
                placeholder="08012345678"
                {...register('contactPhone')}
              />
            </Field>
            <Field label="Email (optional)" error={errors.contactEmail?.message}>
              <input className={INPUT} type="email" {...register('contactEmail')} />
            </Field>
          </div>
        </Section>

        <div className="flex flex-col gap-3 sm:flex-row">
          <button type="submit" disabled={isSaving} className={BTN_PRIMARY}>
            {isSaving
              ? isEdit
                ? 'Saving...'
                : 'Submitting...'
              : isEdit
                ? 'Save Changes'
                : 'Submit Lodge'}
          </button>
          <Link to="/dashboard/listings" className={BTN_OUTLINE}>
            Cancel
          </Link>
        </div>
      </form>
    </PageShell>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className={`${CARD} flex flex-col gap-4 p-4 sm:p-6`}>
      <h2 className={`${DISPLAY_FONT} text-base font-bold text-black`}>{title}</h2>
      {children}
    </section>
  );
}

function Field({
  label,
  hint,
  error,
  children,
}: {
  label: string;
  hint?: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-sm font-semibold text-black">{label}</span>
      {hint && <span className="-mt-1 text-xs text-gray-600">{hint}</span>}
      {children}
      {error && <span className="text-xs text-[#c0392b]">{error}</span>}
    </label>
  );
}
