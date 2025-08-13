
'use client';

import dynamic from 'next/dynamic';
import { QuizGameSkeleton } from '@/components/quiz-game-skeleton';

const QuizGame = dynamic(
  () => import('@/components/quiz-game').then((mod) => mod.QuizGame),
  {
    ssr: false,
    loading: () => <QuizGameSkeleton />,
  }
);

export default function StartQuizPage() {
  return <QuizGame />;
}
