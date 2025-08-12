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
      <div className="flex flex-col items-center justify-center min-h-screen text-center p-4">
        <XCircle className="w-16 h-16 sm:w-24 sm:h-24 text-destructive mb-4" />
        <h2 className="text-2xl sm:text-4xl font-bold mb-2">Oops!</h2>
        <p className="text-lg sm:text-xl mb-6 text-muted-foreground">We couldn't load a question for you.</p>
        <Button onClick={fetchNewQuestion} className="h-12 text-base">Try Again</Button>
      </div>
    );
  }

  return (
    <>
      <div className="relative flex flex-col items-center justify-center min-h-screen p-4 sm:p-6 md:p-8">
        <div className="absolute top-4 left-4">
            <Button variant="outline" size="icon" onClick={() => router.push('/quiz')} className="h-10 w-10 sm:h-12 sm:w-12 rounded-full">
              <ArrowLeft className="w-5 h-5 sm:w-6 sm:h-6" />
            </Button>
        </div>
        <div className="absolute top-4 right-4 bg-card text-card-foreground font-bold px-4 py-2 sm:px-5 sm:py-3 rounded-full text-base sm:text-xl shadow-lg border">
          Score: {score}
        </div>
        
        {showConfetti && <Confetti />}

        <Card className="w-full max-w-3xl text-center">
          <CardHeader>
            <CardTitle className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground break-words">
              {question?.question}
            </CardTitle>
            <CardDescription className="text-base sm:text-lg md:text-xl text-muted-foreground pt-2">
              Select the correct answer below.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
              {question?.options.map((option, index) => (
                <Button
                  key={index}
                  onClick={() => handleAnswer(option)}
                  disabled={status !== 'playing'}
                  variant={selectedAnswer === option ? (isCorrect ? 'default' : 'destructive') : 'secondary'}
                  size="lg"
                  className="h-20 sm:h-24 text-2xl sm:text-3xl w-full transform transition-transform hover:scale-105"
                >
                  {option}
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>

        <AlertDialog open={status === 'answered'}>
          <AlertDialogContent className="text-center w-[90%] sm:w-full max-w-sm rounded-lg">
            <AlertDialogHeader>
              {isCorrect ? (
                <>
                  <PartyPopper className="w-16 h-16 sm:w-20 sm:h-20 text-accent mx-auto" />
                  <AlertDialogTitle className="text-3xl sm:text-4xl text-foreground">Correct!</AlertDialogTitle>
                  <AlertDialogDescription className="text-base sm:text-lg text-muted-foreground">
                    Awesome job! You earned 10 points!
                  </AlertDialogDescription>
                </>
              ) : (
                <>
                  <XCircle className="w-16 h-16 sm:w-20 sm:h-20 text-destructive mx-auto" />
                  <AlertDialogTitle className="text-3xl sm:text-4xl text-foreground">Nice Try!</AlertDialogTitle>
                  <AlertDialogDescription className="text-base sm:text-lg text-muted-foreground">
                    The correct answer was {question?.answer}. Keep going!
                  </AlertDialogDescription>
                </>
              )}
            </AlertDialogHeader>
            <AlertDialogAction onClick={handleNextQuestion} className="h-12 w-full text-lg mt-4">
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
