import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { z } from 'zod';

import { useAuthStore } from '@/stores/authStore';
import { PageShell } from './page-shell';
import { BTN_OUTLINE, BTN_PRIMARY, CARD, DISPLAY_FONT, INPUT } from './shared';

const ProfileSchema = z.object({
  fullName: z.string().trim().min(2, 'Enter your full name'),
  email: z.email('Enter a valid email'),
  phone: z
    .string()
    .trim()
    .regex(/^[0-9+\s-]{10,15}$/, 'Enter a valid phone number'),
});

const PasswordSchema = z
  .object({
    currentPassword: z.string().min(1, 'Enter your current password'),
    newPassword: z.string().min(8, 'Use at least 8 characters'),
    confirmPassword: z.string().min(1, 'Confirm your new password'),
  })
  .refine((d) => d.newPassword === d.confirmPassword, {
    path: ['confirmPassword'],
    message: 'Passwords do not match',
  });

type ProfileForm = z.infer<typeof ProfileSchema>;
type PasswordForm = z.infer<typeof PasswordSchema>;

export default function Profile() {
  const user = useAuthStore((s) => s.user);
  const initials = user
    ? `${user.firstname?.[0] ?? ''}${user.lastname?.[0] ?? ''}`.toUpperCase()
    : '';

  return (
    <PageShell headerTitle="Profile" narrow>
      <h1 className={`${DISPLAY_FONT} text-2xl font-bold text-black sm:text-3xl`}>Profile</h1>
      <p className="mt-1 text-sm text-gray-600">Manage your account information.</p>

      <div className="mt-6 flex flex-col gap-5">
        <section
          className={`${CARD} flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-6`}
        >
          <div className="flex items-center gap-4">
            <div className="flex size-14 shrink-0 items-center justify-center rounded-full bg-primary text-lg font-bold text-white sm:size-16 sm:text-xl">
              {initials}
            </div>
            <div>
              <p className="font-bold text-black">
                {user?.firstname} {user?.lastname}
              </p>
              <p className="text-sm text-gray-600">Lodge Owner · LodgeLens</p>
            </div>
          </div>
          <button type="button" className={`${BTN_OUTLINE} self-start !px-4 !py-2 text-xs`}>
            Change Photo
          </button>
        </section>

        <PersonalInfo />
        <ChangePassword />
        <DangerZone />
      </div>
    </PageShell>
  );
}

function PersonalInfo() {
  const user = useAuthStore((s) => s.user);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ProfileForm>({
    resolver: zodResolver(ProfileSchema),
    defaultValues: {
      fullName: user ? `${user.firstname} ${user.lastname}` : '',
      email: user?.email ?? '',
      phone: '', // your User type has no phone yet; load it from the profile API
    },
  });

  const onSubmit = async (values: ProfileForm) => {
    // TODO: call your update-profile mutation, then update the auth store with setUser.
    console.log('update profile', values);
    toast.success('Profile updated');
  };

  return (
    <section className={`${CARD} p-4 sm:p-6`}>
      <h2 className={`${DISPLAY_FONT} text-base font-bold text-black`}>Personal Information</h2>
      <form onSubmit={handleSubmit(onSubmit)} className="mt-4 flex flex-col gap-4" noValidate>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Full Name" error={errors.fullName?.message}>
            <input className={INPUT} {...register('fullName')} />
          </Field>
          <Field label="Email Address" error={errors.email?.message}>
            <input className={INPUT} type="email" {...register('email')} />
          </Field>
          <Field label="Phone Number" error={errors.phone?.message}>
            <input className={INPUT} inputMode="tel" {...register('phone')} />
          </Field>
        </div>
        <button type="submit" disabled={isSubmitting} className={`${BTN_PRIMARY} self-start`}>
          {isSubmitting ? 'Saving...' : 'Save Changes'}
        </button>
      </form>
    </section>
  );
}

function ChangePassword() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<PasswordForm>({
    resolver: zodResolver(PasswordSchema),
    defaultValues: { currentPassword: '', newPassword: '', confirmPassword: '' },
  });

  const onSubmit = async (values: PasswordForm) => {
    // TODO: call your change-password mutation.
    console.log('change password', Object.keys(values));
    toast.success('Password updated');
    reset();
  };

  return (
    <section className={`${CARD} p-4 sm:p-6`}>
      <h2 className={`${DISPLAY_FONT} text-base font-bold text-black`}>Change Password</h2>
      <form onSubmit={handleSubmit(onSubmit)} className="mt-4 flex flex-col gap-4" noValidate>
        <div className="grid gap-4 md:grid-cols-3">
          <Field label="Current Password" error={errors.currentPassword?.message}>
            <input
              className={INPUT}
              type="password"
              autoComplete="current-password"
              placeholder="••••••••"
              {...register('currentPassword')}
            />
          </Field>
          <Field label="New Password" error={errors.newPassword?.message}>
            <input
              className={INPUT}
              type="password"
              autoComplete="new-password"
              placeholder="••••••••"
              {...register('newPassword')}
            />
          </Field>
          <Field label="Confirm New Password" error={errors.confirmPassword?.message}>
            <input
              className={INPUT}
              type="password"
              autoComplete="new-password"
              placeholder="••••••••"
              {...register('confirmPassword')}
            />
          </Field>
        </div>
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex items-center justify-center self-start rounded-xl bg-[#e8604c] px-5 py-2.5 text-sm font-semibold text-white hover:opacity-90 disabled:opacity-60"
        >
          {isSubmitting ? 'Updating...' : 'Update Password'}
        </button>
      </form>
    </section>
  );
}

function DangerZone() {
  const handleDelete = () => {
    // if (!window.confirm('Delete your account permanently? This cannot be undone.')) return;
    // TODO: call your delete-account mutation, then logout and redirect.
    toast.error('Delete account is not connected yet');
  };

  return (
    <section className="rounded-2xl border border-[#f3d3cd] bg-white p-4 sm:p-6">
      <h2 className="text-base font-bold text-[#e8604c]">Danger Zone</h2>
      <p className="mt-1 text-sm text-gray-600">
        Deleting your account is permanent and cannot be undone.
      </p>
      <button
        type="button"
        onClick={handleDelete}
        className="mt-4 inline-flex rounded-xl border border-[#f3d3cd] bg-[#fdf0ed] px-5 py-2.5 text-sm font-semibold text-[#e8604c] hover:bg-[#fbe5e0]"
      >
        Delete Account
      </button>
    </section>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-sm font-semibold text-black">{label}</span>
      {children}
      {error && <span className="text-xs text-[#c0392b]">{error}</span>}
    </label>
  );
}
