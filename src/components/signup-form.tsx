import { cn } from '@/lib/utils';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { Button } from '@/components/ui/button';
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel } from '@/components/ui/field';
import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { useNavigate } from '@tanstack/react-router';
import { useSignup } from '@/hooks/use-auth';
import { Building2, GraduationCap, Eye, EyeOff } from 'lucide-react';
import { Link } from '@tanstack/react-router';

type AccountType = 'STUDENT' | 'LODGE_OWNER';

const FormSchema = z
  .object({
    first_name: z.string().min(1, 'First name is required'),
    last_name: z.string().min(1, 'Last name is required'),
    email: z.email('Invalid email address'),
    password: z.string().min(8, 'Password must be at least 8 characters'),
    confirm_password: z.string(),
  })
  .refine((data) => data.password === data.confirm_password, {
    message: "Passwords don't match",
    path: ['confirm_password'],
  });

export function SignupForm({ className, ...props }: React.ComponentProps<'form'>) {
  const navigate = useNavigate();
  const [role, setRole] = useState<AccountType>('LODGE_OWNER');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const { mutate: signup, isPending, isError, error, isSuccess } = useSignup();
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      first_name: '',
      last_name: '',
      email: '',
      password: '',
      confirm_password: '',
    },
  });

  const onSubmit = (data: z.infer<typeof FormSchema>) => {
    const { confirm_password, first_name, last_name, ...rest } = data;

    const payload = {
      ...rest,
      firstname: first_name,
      lastname: last_name,
      role,
    };

    // Log the data before sending it
    console.log('Signup form data:', data);
    console.log('Signup payload sent to backend:', payload);

    signup(payload, {
      onSuccess: (response) => {
        console.log('Signup successful:', response);

        reset();
        setRole('STUDENT');

        navigate({
          to: '/login',
        });
      },
      onError: (error: any) => {
        console.error('Signup failed:', error);
        console.error('Backend error response:', error.response?.data);
        console.error('HTTP status:', error.response?.status);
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
        <div className="flex flex-col items-start gap-1 text-left">
          <h1 className="text-3xl text-black font-bold">Create your account</h1>
          <p className="text-sm text-balance text-gray-300">
            Find housing near your campus in minutes
          </p>
        </div>
        <div className="flex items-center gap-6">
          <Field className="basis-1/2">
            <Button
              variant="outline"
              type="button"
              onClick={() => setRole('STUDENT')}
              className={`w-30 h-30 flex flex-col rounded-xl  ${role === 'STUDENT' ? 'border-primary' : 'border-[#D4C9B2]'} text-sm font-semibold transition-opacity hover:opacity-90 mt-1  [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-8 active:not-aria-[haspopup]:translate-y-0`}
            >
              <div className="">
                <GraduationCap className="text-primary" />
              </div>
              <h5>Student</h5>
              <p className="text-[10px]">Find housing near campus</p>
            </Button>
          </Field>
          <Field className="basis-1/2">
            <Button
              variant="outline"
              type="button"
              onClick={() => setRole('LODGE_OWNER')}
              className={`w-30 h-30 gap-2 flex flex-col rounded-xl ${role === 'LODGE_OWNER' ? 'border-primary' : 'border-[#D4C9B2]'} py-3.5 text-sm font-semibold transition-opacity hover:opacity-90 mt-1 [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-8 active:not-aria-[haspopup]:translate-y-0`}
            >
              <Building2 className="text-primary" />
              <div className="flex flex-col gap-2">
                <h5>Lodge Owner</h5>
                <p className="text-[10px]">List your properties</p>
              </div>
            </Button>
          </Field>
        </div>
        <Field>
          <FieldLabel htmlFor="first-name">First Name</FieldLabel>
          <Input
            id="firstName"
            type="text"
            placeholder="John"
            {...register('first_name')}
            className="bg-white border-[#D4C9B2] h-9"
          />
          {errors.first_name && <FieldError>{errors.first_name.message}</FieldError>}
        </Field>
        <Field>
          <FieldLabel htmlFor="last-name">Last Name</FieldLabel>
          <Input
            id="lastName"
            type="text"
            placeholder="Doe"
            {...register('last_name')}
            className="bg-white border-[#D4C9B2] h-9"
          />
          {errors.last_name && <FieldError>{errors.last_name.message}</FieldError>}
        </Field>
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
          <FieldLabel htmlFor="password">Password</FieldLabel>
          <div className="relative">
            <Input
              id="password"
              type="password"
              {...register('password')}
              className="bg-white border-[#D4C9B2] h-9"
            />
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              onClick={() => setShowPassword(!showPassword)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              className="absolute top-1/2 right-3 -translate-y-1/2  transition-colors hover:text-foreground "
            >
              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </Button>
          </div>
          {errors.password && <FieldError>{errors.password.message}</FieldError>}
        </Field>
        <Field>
          <FieldLabel htmlFor="confirm-password">Confirm Password</FieldLabel>
          <div className="relative">
            <Input
              id="confirm-password"
              type="password"
              {...register('confirm_password')}
              className="bg-white border-[#D4C9B2] h-9"
            />
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              aria-label={showConfirmPassword ? 'Hide password' : 'Show password'}
              className="absolute top-1/2 right-3 -translate-y-1/2 text-zinc-400 transition-colors hover:text-zinc-900 dark:text-zinc-500 dark:hover:text-zinc-100"
            >
              {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </Button>
          </div>
          {errors.confirm_password && <FieldError>{errors.confirm_password.message}</FieldError>}
        </Field>
        <Field>
          <Button className="text-white py-5" type="submit" disabled={isPending}>
            {isPending ? 'Creating account...' : 'Create Account'}
          </Button>
        </Field>

        {isError && (
          <p className="text-center text-sm text-red-500">
            {error instanceof Error ? error.message : 'Signup failed'}
          </p>
        )}

        {isSuccess && (
          <p className="text-center text-sm text-green-600">Account created successfully!</p>
        )}

        <Field>
          {/* <Button variant="outline" type="button">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
              <path
                d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"
                fill="currentColor"
              />
            </svg>
            Sign up with GitHub
          </Button> */}
          <FieldDescription className="px-6 text-center">
            Already have an account?{' '}
            <Link to="/login" className="text-primary underline hover:text-primary/80">
              Sign in
            </Link>
          </FieldDescription>
        </Field>
      </FieldGroup>
    </form>
  );
}
