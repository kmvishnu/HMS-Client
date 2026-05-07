import { cn } from './Button';

interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'rect' | 'circle' | 'text';
}

const Skeleton = ({ className, variant = 'rect', ...props }: SkeletonProps) => {
  return (
    <div
      className={cn(
        'animate-pulse bg-slate-200',
        variant === 'rect' && 'rounded-xl',
        variant === 'circle' && 'rounded-full',
        variant === 'text' && 'rounded h-4 w-full',
        className
      )}
      {...props}
    />
  );
};

const HotelCardSkeleton = () => (
  <div className="space-y-4">
    <Skeleton className="aspect-[4/3] w-full" />
    <div className="space-y-2">
      <Skeleton className="h-6 w-3/4" />
      <Skeleton className="h-4 w-1/2" />
      <Skeleton className="h-5 w-1/4 mt-4" />
    </div>
  </div>
);

export { Skeleton, HotelCardSkeleton };
