
import { QuizGame } from '@/components/quiz-game';
import { QuizGameSkeleton } from '@/components/quiz-game-skeleton';
import { Suspense } from 'react';

export default function StartQuizPage() {
  return (
    <Suspense fallback={<QuizGameSkeleton />}>
      <QuizGame />
    </Suspense>
  );
}
