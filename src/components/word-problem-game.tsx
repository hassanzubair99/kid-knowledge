
'use client';

import { useState, useEffect, useCallback } from 'react';
import { getWordProblem } from '@/app/word-problems/actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { CheckCircle, XCircle, RefreshCw, Trophy } from 'lucide-react';
import { Spinner } from './spinner';
import { Confetti } from './confetti';
import { markActivityAsCompleted } from '@/lib/activity-tracker';

type GameState = 'loading' | 'playing' | 'incorrect' | 'correct' | 'finished';

interface Problem {
  problem: string;
  answer: number;
}

export function WordProblemGame() {
  const [gameState, setGameState] = useState<GameState>('loading');
  const [problem, setProblem] = useState<Problem | null>(null);
  const [userAnswer, setUserAnswer] = useState('');
  const [score, setScore] = useState(0);
  const [showConfetti, setShowConfetti] = useState(false);
  const [questionsAnswered, setQuestionsAnswered] = useState(0);

  const fetchNewProblem = useCallback(async () => {
    setGameState('loading');
    setShowConfetti(false);
    setUserAnswer('');
    const result = await getWordProblem();
    if (result.success) {
      setProblem(result.data);
      setGameState('playing');
    } else {
      // Handle error
      console.error(result.error);
    }
  }, []);

  useEffect(() => {
    fetchNewProblem();
  }, [fetchNewProblem]);

  const handleCheckAnswer = () => {
    if (!problem) return;
    const isCorrect = parseInt(userAnswer, 10) === problem.answer;
    if (isCorrect) {
      setGameState('correct');
      setScore(prev => prev + 10);
      setShowConfetti(true);
      setTimeout(() => {
        const newCount = questionsAnswered + 1;
        setQuestionsAnswered(newCount);
        if (newCount >= 5) { // Finish after 5 questions
          setGameState('finished');
          markActivityAsCompleted('word-problems');
        } else {
          fetchNewProblem();
        }
      }, 2000);
    } else {
      setGameState('incorrect');
    }
  };
  
  const handleTryAgain = () => {
      setGameState('playing');
      setUserAnswer('');
  }

  const restartGame = () => {
    setScore(0);
    setQuestionsAnswered(0);
    setShowConfetti(false);
    fetchNewProblem();
  };
  
  if (gameState === 'loading') {
      return (
        <div className="flex flex-col items-center justify-center gap-2 text-muted-foreground p-8">
          <Spinner />
          <p className="text-lg mt-4">Generating a new word problem...</p>
        </div>
      )
  }
  
  if (gameState === 'finished') {
    return (
      <div className="relative">
        {showConfetti && <Confetti />}
        <Card className="text-center p-6">
          <Trophy className="w-16 h-16 text-yellow-400 mx-auto mb-4" />
          <h2 className="text-3xl font-bold mb-2">Challenge Complete!</h2>
          <p className="text-muted-foreground mb-2 text-lg">You answered 5 questions.</p>
          <p className="text-2xl font-bold mb-6">Final Score: {score}</p>
          <Button onClick={restartGame}>
            <RefreshCw className="mr-2 h-4 w-4" />
            Play Again
          </Button>
        </Card>
      </div>
    );
  }

  return (
    <Card>
      <CardHeader>
         <div className="flex justify-between items-center">
            <CardDescription>Question {questionsAnswered + 1} of 5</CardDescription>
            <div className="font-bold text-lg">Score: {score}</div>
         </div>
        <CardTitle className="text-xl sm:text-2xl pt-4 text-center">{problem?.problem}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {gameState === 'playing' && (
          <div className="space-y-4">
            <Input
              type="number"
              placeholder="Type your numerical answer here..."
              value={userAnswer}
              onChange={(e) => setUserAnswer(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && (e.preventDefault(), handleCheckAnswer())}
            />
            <Button onClick={handleCheckAnswer} className="w-full">Check Answer</Button>
          </div>
        )}

        {gameState === 'correct' && (
          <Alert variant="default" className="bg-green-100 dark:bg-green-900/30 border-green-500">
            <CheckCircle className="h-5 w-5 text-green-500" />
            <AlertTitle className="text-green-700 dark:text-green-400">Correct!</AlertTitle>
            <AlertDescription className="text-green-700 dark:text-green-400">
              Great job! Loading next problem...
            </AlertDescription>
          </Alert>
        )}
        
        {gameState === 'incorrect' && (
          <div className="space-y-4">
            <Alert variant="destructive">
              <XCircle className="h-5 w-5" />
              <AlertTitle>Not Quite</AlertTitle>
              <AlertDescription>
                That's not the right answer. The correct answer was <strong className="font-bold">{problem?.answer}</strong>.
                <br/>
                Try the next problem!
              </AlertDescription>
            </Alert>
            <Button onClick={() => fetchNewProblem()} className="w-full">Next Problem</Button>
          </div>
        )}
      </CardContent>
       <CardFooter className="flex-col items-start gap-2 pt-6">
          <Label htmlFor="rough-work" className="text-sm font-semibold">Rough Work</Label>
          <Textarea id="rough-work" placeholder="You can do your calculations here. This won't be graded." rows={4} />
       </CardFooter>
    </Card>
  );
}
