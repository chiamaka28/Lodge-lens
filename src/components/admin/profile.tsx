import * as React from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { z } from 'zod';

import { PageShell } from '@/components/dashboard/page-shell';
import { BTN_OUTLINE, BTN_PRIMARY, CARD, DISPLAY_FONT, INPUT } from '@/components/dashboard/shared';
import { useAuthStore } from '@/stores/authStore';

const Schema = z.object({
  fullName: z.string().trim().min(2, 'Enter your full name'),
  email: z.string().trim().email('Enter a valid email'),
});

type FormValues = z.infer<typeof Schema>;

export default function AdminProfile() {
  const user = useAuthStore((s) => s.user);
  const initials = user
    ? `${user.firstname?.[0] ?? ''}${user.lastname?.[0] ?? ''}`.toUpperCase()
    : '';

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(Schema),
    defaultValues: {
      fullName: user ? `${user.firstname} ${user.lastname}` : '',
      email: user?.email ?? '',
    },
  });

  const onSubmit = async (values: FormValues) => {
    // TODO: call your update-profile mutation, then update the auth store with setUser.
    console.log('update admin profile', values);
    toast.success('Profile updated');
  };

  return (
    <PageShell headerTitle="Profile" narrow>
      <h1 className={`${DISPLAY_FONT} text-2xl font-bold text-black sm:text-3xl`}>Profile</h1>
      <p className="mt-1 text-sm text-gray-600">Manage your administrator account.</p>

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
              <p className="text-sm text-gray-600">Platform Admin · LodgeLens</p>
            </div>
          </div>
          <button type="button" className={`${BTN_OUTLINE} self-start !px-4 !py-2 text-xs`}>
            Change Photo
          </button>
        </section>

        <section className={`${CARD} p-4 sm:p-6`}>
          <h2 className={`${DISPLAY_FONT} text-base font-bold text-black`}>Account Information</h2>
          <form onSubmit={handleSubmit(onSubmit)} className="mt-4 flex flex-col gap-4" noValidate>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Full Name" error={errors.fullName?.message}>
                <input className={INPUT} {...register('fullName')} />
              </Field>
              <Field label="Email Address" error={errors.email?.message}>
                <input className={INPUT} type="email" {...register('email')} />
              </Field>
            </div>
            <button type="submit" disabled={isSubmitting} className={`${BTN_PRIMARY} self-start`}>
              {isSubmitting ? 'Saving...' : 'Save Changes'}
            </button>
          </form>
        </section>
      </div>
    </PageShell>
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
