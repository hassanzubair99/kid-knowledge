import { QuizGame } from '@/components/quiz-game';
import { Skeleton } from '@/components/ui/skeleton';
import { Suspense } from 'react';

function QuizSkeleton() {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen p-4 text-white">
            <div className="w-full max-w-3xl space-y-8">
                <Skeleton className="h-24 w-full bg-white/30 rounded-2xl" />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Skeleton className="h-32 w-full bg-white/30 rounded-2xl" />
                    <Skeleton className="h-32 w-full bg-white/30 rounded-2xl" />
                    <Skeleton className="h-32 w-full bg-white/30 rounded-2xl" />
                    <Skeleton className="h-32 w-full bg-white/30 rounded-2xl" />
                </div>
            </div>
        </div>
    );
}

export default function StartQuizPage() {
  return (
    <Suspense fallback={<QuizSkeleton />}>
      <QuizGame />
    </Suspense>
  );
}
