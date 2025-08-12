import { Skeleton } from '@/components/ui/skeleton';

export function QuizGameSkeleton() {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen p-4">
            <div className="w-full max-w-3xl space-y-8">
                <Skeleton className="h-32 sm:h-40 w-full rounded-lg" />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                    <Skeleton className="h-20 sm:h-24 w-full rounded-lg" />
                    <Skeleton className="h-20 sm:h-24 w-full rounded-lg" />
                    <Skeleton className="h-20 sm:h-24 w-full rounded-lg" />
                    <Skeleton className="h-20 sm:h-24 w-full rounded-lg" />
                </div>
            </div>
        </div>
    );
}
