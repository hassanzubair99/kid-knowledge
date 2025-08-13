
'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { AlertDialog, AlertDialogContent, AlertDialogDescription, AlertDialogHeader, AlertDialogTitle } from '@/components/ui/alert-dialog';
import { PartyPopper, XCircle, ArrowLeft } from 'lucide-react';
import { Confetti } from './confetti';
import { QuizGameSkeleton } from './quiz-game-skeleton';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';

type QuizStatus = 'playing' | 'answered' | 'loading' | 'error';
type Topic = 'addition' | 'subtraction' | 'multiplication' | 'division';

interface Question {
  question: string;
  answer: number;
  options: number[];
}

function generateLocalQuestion(topic: Topic, grade: number | string): Question {
  let num1: number, num2: number, answer: number;

  const getGradeNumber = (grade: number | string): number => {
    if (typeof grade === 'string') {
      if (grade.toLowerCase() === 'kg1') return 0;
      return parseInt(grade, 10);
    }
    return grade;
  }
  
  const gradeNum = getGradeNumber(grade);

  const getRange = (base: number, multiplier: number) => {
    if (gradeNum === 0) { // KG1
      return base / 2;
    }
    return Math.floor(Math.pow(base, gradeNum) * multiplier);
  }

  switch (topic) {
    case 'addition':
      num1 = Math.floor(Math.random() * getRange(10, 2));
      num2 = Math.floor(Math.random() * getRange(10, 2));
      answer = num1 + num2;
      return { question: `${num1} + ${num2} = ?`, answer, options: generateOptions(answer) };
    
    case 'subtraction':
      num1 = Math.floor(Math.random() * getRange(10, 2)) + getRange(5, 1);
      num2 = Math.floor(Math.random() * getRange(10, 1));
      if (num1 < num2) [num1, num2] = [num2, num1]; // ensure positive result
      answer = num1 - num2;
      return { question: `${num1} - ${num2} = ?`, answer, options: generateOptions(answer) };

    case 'multiplication':
      num1 = Math.floor(Math.random() * getRange(5, 2)) + 1;
      num2 = Math.floor(Math.random() * (gradeNum < 3 ? 10 : getRange(4,2))) + 1;
      answer = num1 * num2;
      return { question: `${num1} × ${num2} = ?`, answer, options: generateOptions(answer) };

    case 'division':
      num2 = Math.floor(Math.random() * (getRange(3,2) - 1)) + 2; // Divisor
      if (num2 === 0) num2 = 1;
      answer = Math.floor(Math.random() * (getRange(3,2) - 1)) + 2; // Result
      num1 = num2 * answer; // Dividend
      return { question: `${num1} ÷ ${num2} = ?`, answer, options: generateOptions(answer) };
      
    default: // Fallback to addition
      num1 = Math.floor(Math.random() * 20) + 1;
      num2 = Math.floor(Math.random() * 20) + 1;
      answer = num1 + num2;
      return { question: `${num1} + ${num2} = ?`, answer, options: generateOptions(answer) };
  }
}

function generateOptions(correctAnswer: number): number[] {
  const options = new Set<number>();
  options.add(correctAnswer);
  
  const maxOffset = Math.max(10, Math.floor(correctAnswer * 0.5));

  while (options.size < 4) {
    const randomOffset = Math.floor(Math.random() * (maxOffset * 2)) - maxOffset;
    const incorrectOption = correctAnswer + randomOffset;
    if (incorrectOption !== correctAnswer && incorrectOption >= 0) {
      options.add(incorrectOption);
    }
  }

  // Shuffle the options
  return Array.from(options).sort(() => Math.random() - 0.5);
}


export function QuizGame() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { toast } = useToast();

  const [question, setQuestion] = useState<Question | null>(null);
  const [status, setStatus] = useState<QuizStatus>('loading');
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [score, setScore] = useState(0);
  const [showConfetti, setShowConfetti] = useState(false);

  const topic = useMemo(() => {
    return (searchParams.get('topic') as Topic) || 'addition';
  }, [searchParams]);

  const grade = useMemo(() => {
    return searchParams.get('class') || 'kg1';
  }, [searchParams]);

  const fetchNewQuestion = useCallback(() => {
    setStatus('loading');
    setShowConfetti(false);
    try {
      const newQuestion = generateLocalQuestion(topic, grade);
      setQuestion(newQuestion);
      setStatus('playing');
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Oh no! Something went wrong.',
        description: 'Could not generate a question.',
      });
      setStatus('error');
    }
  }, [topic, grade, toast]);

  useEffect(() => {
    fetchNewQuestion();
  }, [fetchNewQuestion]);
  
  const handleNextQuestion = useCallback(() => {
    setSelectedAnswer(null);
    setIsCorrect(null);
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
    
    setTimeout(() => {
        handleNextQuestion();
    }, 1500);
  };
  

  if (status === 'loading' || !question) {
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
        <div className="absolute top-4 left-4 sm:top-6 sm:left-6">
            <Button variant="outline" size="icon" onClick={() => router.push('/quiz')} className="h-10 w-10 sm:h-12 sm:w-12 rounded-full">
              <ArrowLeft className="w-5 h-5 sm:w-6 sm:h-6" />
            </Button>
        </div>
        <div className="absolute top-4 right-4 sm:top-6 sm:right-6 bg-card text-card-foreground font-bold px-4 py-2 sm:px-5 sm:py-3 rounded-full text-base sm:text-xl shadow-lg border">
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
           <CardFooter className="flex-col items-start gap-2 pt-6">
              <Label htmlFor="rough-work" className="text-sm font-semibold">Rough Work</Label>
              <Textarea id="rough-work" placeholder="You can do your calculations here. This won't be graded." rows={3} />
            </CardFooter>
        </Card>

        <AlertDialog open={status === 'answered' && isCorrect !== null}>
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
            {/* The dialog will close automatically */}
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </>
  );
}
