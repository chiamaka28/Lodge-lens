import { cn } from '@/lib/utils';
import { zodResolver } from '@hookform/resolvers/zod';
import { Link, useNavigate, useSearch } from '@tanstack/react-router';
import { useAuthStore } from '@/stores/authStore';
import { useLogin } from '@/hooks/use-auth';
import { toast } from 'sonner';
import { z } from 'zod';
import { useForm } from 'react-hook-form';
import { Button } from '@/components/ui/button';
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';

const FormSchema = z.object({
  email: z.email().nonempty({
    message: 'Email is required',
  }),
  password: z.string().nonempty({
    message: 'Password is required',
  }),
});

type LoginFormValues = z.infer<typeof FormSchema>;

function getSafeRedirect(redirect?: string): string {
  if (redirect && redirect.startsWith('/') && !redirect.startsWith('//')) {
    return redirect;
  }

  return '/';
}

export function LoginForm({ className, ...props }: React.ComponentProps<'form'>) {
  const navigate = useNavigate();

  const { redirect } = useSearch({
    from: '/(auth)/login',
  });

  const { mutate: login, isPending } = useLogin();
  const setAuth = useAuthStore((state) => state.setAuth);

  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<LoginFormValues>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const onSubmit = (userData: LoginFormValues) => {
    login(userData, {
      onSuccess: (response) => {
        const { accessToken, refreshToken, user } = response.data;

        setAuth(user, accessToken, refreshToken);

        toast.success('You have successfully logged in!');
        reset();

        switch (user.role) {
          case 'ADMIN':
            navigate({ to: '/admin' });
            return;

          case 'LODGE_OWNER':
            navigate({ to: '/dashboard' });
            return;

          case 'STUDENT':
            window.location.assign(getSafeRedirect(redirect));
            return;

          default:
            toast.error('Your account role could not be identified.');
        }
      },

      onError: (error) => {
        toast.error(error.message || 'Login failed. Please try again.');
      },
    });
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className={cn('flex flex-col gap-6', className)}
      {...props}
    >
      <FieldGroup>
        <div className="flex flex-col items-center gap-1 text-center">
          <h1 className="text-2xl font-bold">Login to your account</h1>

          <p className="text-sm text-balance text-muted-foreground">
            Enter your email below to login to your account
          </p>
        </div>

        <Field>
          <FieldLabel htmlFor="email">Email</FieldLabel>

          <Input
            id="email"
            type="email"
            placeholder="m@example.com"
            {...register('email')}
            className="bg-white border-[#D4C9B2] h-9"
          />

          {errors.email && <FieldError>{errors.email.message}</FieldError>}
        </Field>

        <Field>
          <div className="flex items-center">
            <FieldLabel htmlFor="password">Password</FieldLabel>

            <a href="#" className="ml-auto text-sm underline-offset-4 hover:underline">
              Forgot your password?
            </a>
          </div>

          <div className="relative">
            <Input
              id="password"
              type={showPassword ? 'text' : 'password'}
              className="h-9 bg-white border-[#D4C9B2] pr-10"
              {...register('password')}
            />

            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              onClick={() => setShowPassword((previous) => !previous)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              className="absolute right-2 top-1/2 z-10 -translate-y-1/2 transition-none hover:bg-transparent"
            >
              {showPassword ? (
                <EyeOff className="h-4 w-4 shrink-0" />
              ) : (
                <Eye className="h-4 w-4 shrink-0" />
              )}
            </Button>
          </div>

          {errors.password && <FieldError>{errors.password.message}</FieldError>}
        </Field>

        <Field>
          <Button className="text-white py-5" type="submit" disabled={isPending}>
            {isPending ? 'Logging in...' : 'Login'}
          </Button>
        </Field>

        <Field>
          <FieldDescription className="text-center">
            Don&apos;t have an account?{' '}
            <Link
              to="/signup"
              search={{ redirect }}
              className="text-primary underline hover:text-primary/80"
            >
              Sign up
            </Link>
          </FieldDescription>
        </Field>
      </FieldGroup>
    </form>
  );
}
