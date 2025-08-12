'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { getQuestion } from '@/app/quiz/actions';
import type { AdaptiveQuestionOutput } from '@/ai/flows/adaptive-question-generation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { useToast } from '@/hooks/use-toast';
import { AlertDialog, AlertDialogAction, AlertDialogContent, AlertDialogDescription, AlertDialogHeader, AlertDialogTitle } from '@/components/ui/alert-dialog';
import { PartyPopper, XCircle, ArrowLeft } from 'lucide-react';
import { Confetti } from './confetti';

type QuizStatus = 'playing' | 'answered' | 'loading' | 'error';

export function QuizGame() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { toast } = useToast();

  const [question, setQuestion] = useState<AdaptiveQuestionOutput | null>(null);
  const [status, setStatus] = useState<QuizStatus>('loading');
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [score, setScore] = useState(0);
  const [showConfetti, setShowConfetti] = useState(false);

  const quizParams = useMemo(() => ({
    gradeLevel: Number(searchParams.get('gradeLevel')) || 3,
    topic: searchParams.get('topic') || 'addition',
    difficulty: (searchParams.get('difficulty') as 'easy' | 'medium' | 'hard') || 'easy',
  }), [searchParams]);

  const fetchNewQuestion = useCallback(async () => {
    setStatus('loading');
    setShowConfetti(false);
    const result = await getQuestion(quizParams);
    if (result.success) {
      setQuestion(result.data);
      setStatus('playing');
    } else {
      toast({
        variant: 'destructive',
        title: 'Oh no! Something went wrong.',
        description: result.error,
      });
      setStatus('error');
    }
  }, [quizParams, toast]);

  useEffect(() => {
    fetchNewQuestion();
  }, [fetchNewQuestion]);

  const handleAnswer = (answer: number) => {
    if (status !== 'playing') return;
    setSelectedAnswer(answer);
    const correct = answer === question?.answer;
    setIsCorrect(correct);
    setStatus('answered');
    if (correct) {
      setScore((prev) => prev + 10);
      setShowConfetti(true);
    }
  };
  
  const handleNextQuestion = () => {
    setSelectedAnswer(null);
    setIsCorrect(null);
    fetchNewQuestion();
  };

  if (status === 'loading') {
    return <QuizGameSkeleton />;
  }

  if (status === 'error') {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen text-center text-white p-4">
        <XCircle className="w-24 h-24 text-destructive mb-4" />
        <h2 className="text-5xl font-bold mb-2">Oops!</h2>
        <p className="text-2xl mb-6">We couldn't load a question for you.</p>
        <Button onClick={fetchNewQuestion} className="h-16 text-2xl">Try Again</Button>
      </div>
    );
  }

  return (
    <>
      <div className="relative flex flex-col items-center justify-center min-h-screen p-4 sm:p-6 md:p-8">
        <div className="absolute top-4 left-4">
            <Button variant="ghost" size="icon" onClick={() => router.push('/quiz')} className="h-14 w-14 bg-white/30 hover:bg-white/50 rounded-full">
              <ArrowLeft className="w-8 h-8 text-white" />
            </Button>
        </div>
        <div className="absolute top-4 right-4 bg-white/50 text-primary font-bold px-6 py-3 rounded-full text-3xl shadow-lg">
          Score: {score}
        </div>
        
        {showConfetti && <Confetti />}

        <Card className="w-full max-w-3xl text-center border-4 border-white shadow-2xl bg-white/80 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-4xl md:text-5xl lg:text-6xl text-primary break-words">
              {question?.question}
            </CardTitle>
            <CardDescription className="text-xl md:text-2xl text-primary/80 mt-2">
              Select the correct answer below!
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
              {question?.options.map((option, index) => (
                <Button
                  key={index}
                  onClick={() => handleAnswer(option)}
                  disabled={status !== 'playing'}
                  className="h-24 text-4xl w-full transform transition-transform hover:scale-105"
                >
                  {option}
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>

        <AlertDialog open={status === 'answered'}>
          <AlertDialogContent className="text-center border-4 border-white shadow-2xl">
            <AlertDialogHeader>
              {isCorrect ? (
                <>
                  <PartyPopper className="w-24 h-24 text-accent mx-auto" />
                  <AlertDialogTitle className="text-5xl text-accent">Correct!</AlertDialogTitle>
                  <AlertDialogDescription className="text-2xl">
                    Awesome job! You earned 10 points!
                  </AlertDialogDescription>
                </>
              ) : (
                <>
                  <XCircle className="w-24 h-24 text-destructive mx-auto" />
                  <AlertDialogTitle className="text-5xl text-destructive">Nice Try!</AlertDialogTitle>
                  <AlertDialogDescription className="text-2xl">
                    The correct answer was {question?.answer}. Keep going!
                  </AlertDialogDescription>
                </>
              )}
            </AlertDialogHeader>
            <AlertDialogAction onClick={handleNextQuestion} className="h-14 w-full text-2xl mt-4">
              Next Question
            </AlertDialogAction>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </>
  );
}

function QuizGameSkeleton() {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen p-4">
            <div className="w-full max-w-3xl space-y-8">
                <Skeleton className="h-40 w-full bg-white/50 rounded-2xl" />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Skeleton className="h-24 w-full bg-white/50 rounded-2xl" />
                    <Skeleton className="h-24 w-full bg-white/50 rounded-2xl" />
                    <Skeleton className="h-24 w-full bg-white/50 rounded-2xl" />
                    <Skeleton className="h-24 w-full bg-white/50 rounded-2xl" />
                </div>
            </div>
        </div>
    );
}
