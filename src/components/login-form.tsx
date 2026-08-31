import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Field, FieldDescription, FieldGroup, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { useState } from 'react';
import { Building2, GraduationCap, Eye, EyeOff } from 'lucide-react';
import { Link } from '@tanstack/react-router';

type AccountType = 'student' | 'owner';

export function LoginForm({ className, ...props }: React.ComponentProps<'form'>) {
  const [role, setRole] = useState<AccountType>('student');
  const [showPassword, setShowPassword] = useState(false);
  return (
    <form className={cn('flex flex-col gap-6', className)} {...props}>
      <FieldGroup>
        <div className="flex flex-col items-center gap-1 text-center">
          <h1 className="text-2xl font-bold">Login to your account</h1>
          <p className="text-sm text-balance text-muted-foreground">
            Enter your email below to login to your account
          </p>
        </div>
        <div className="flex items-center gap-6">
          <Field className="basis-1/2">
            <Button
              variant="outline"
              type="button"
              onClick={() => setRole('student')}
              className={`w-30 h-30 flex flex-col rounded-xl  ${role === 'student' ? 'border-primary' : 'border-[#D4C9B2]'} text-sm font-semibold transition-opacity hover:opacity-90 mt-1  [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-8 active:not-aria-[haspopup]:translate-y-0`}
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
              onClick={() => setRole('owner')}
              className={`w-30 h-30 gap-2 flex flex-col rounded-xl ${role === 'owner' ? 'border-primary' : 'border-[#D4C9B2]'} py-3.5 text-sm font-semibold transition-opacity hover:opacity-90 mt-1 [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-8 active:not-aria-[haspopup]:translate-y-0`}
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
          <FieldLabel htmlFor="email">Email</FieldLabel>
          <Input
            id="email"
            type="email"
            placeholder="m@example.com"
            className="bg-white border-[#D4C9B2] h-9"
          />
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
        </Field>
        <Field>
          <Button className="text-white py-5" type="submit">
            Login
          </Button>
        </Field>
        <Field>
          <FieldDescription className="text-center">
            Don&apos;t have an account?{' '}
            <Link to="/signup" className="text-primary underline hover:text-primary/80">
              Sign up
            </Link>
          </FieldDescription>
        </Field>
      </FieldGroup>
    </form>
  );
}
