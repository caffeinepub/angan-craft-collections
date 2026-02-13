import { Skeleton } from '../ui/skeleton';

export default function ProductCardSkeleton() {
  return (
    <div className="space-y-4">
      <Skeleton className="w-full aspect-square rounded-sm" />
      <div className="space-y-2">
        <Skeleton className="h-5 w-3/4" />
        <Skeleton className="h-4 w-1/4" />
      </div>
    </div>
  );
}
