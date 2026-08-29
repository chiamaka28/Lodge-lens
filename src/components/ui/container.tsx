import { cn } from '@/lib/utils';

export default function Container({
  className,
  children,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <div className={cn('mx-auto w-full max-w-[1280px]  px-5  ', className)}>{children}</div>;
}
