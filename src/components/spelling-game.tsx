
'use client';

import { useState, useMemo, useEffect, useCallback } from 'react';
import { questions } from '@/lib/questions';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { CheckCircle, XCircle, RefreshCw, Trophy, Lightbulb } from 'lucide-react';
import { Progress } from '@/components/ui/progress';
import { Confetti } from './confetti';
import { markActivityAsCompleted } from '@/lib/activity-tracker';


type GameState = 'playing' | 'incorrect' | 'correct' | 'finished';

const shuffleArray = <T,>(array: T[]): T[] => {
  return [...array].sort(() => Math.random() - 0.5);
};

export function SpellingGame() {
  const [gameState, setGameState] = useState<GameState>('playing');
  const [shuffledQuestions, setShuffledQuestions] = useState(shuffleArray(questions));
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswer, setUserAnswer] = useState('');
  const [practiceInput, setPracticeInput] = useState('');
  const [practiceCount, setPracticeCount] = useState(0);
  const [incorrectAttempts, setIncorrectAttempts] = useState(0);
  const [showConfetti, setShowConfetti] = useState(false);

  const currentQuestion = useMemo(() => shuffledQuestions[currentQuestionIndex], [shuffledQuestions, currentQuestionIndex]);

  const handleCheckAnswer = () => {
    const isCorrect = userAnswer.trim().toLowerCase() === currentQuestion.answer.toLowerCase();
    if (isCorrect) {
      setGameState('correct');
      setTimeout(() => {
        handleNextQuestion();
      }, 1500);
    } else {
      setGameState('incorrect');
      setIncorrectAttempts(prev => prev + 1);
    }
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex < shuffledQuestions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
      resetStateForNextQuestion();
    } else {
      setGameState('finished');
      markActivityAsCompleted('spelling');
      setShowConfetti(true);
    }
  };

  const handlePracticeSubmit = () => {
    if (practiceInput.trim().toLowerCase() === currentQuestion.answer.toLowerCase()) {
      const newCount = practiceCount + 1;
      setPracticeCount(newCount);
      setPracticeInput('');
      if (newCount >= 5) {
        handleNextQuestion();
      }
    }
  };
  
  const resetStateForNextQuestion = () => {
      setGameState('playing');
      setUserAnswer('');
      setPracticeInput('');
      setPracticeCount(0);
      setIncorrectAttempts(0);
  }

  const restartGame = () => {
    setShuffledQuestions(shuffleArray(questions));
    setCurrentQuestionIndex(0);
    resetStateForNextQuestion();
    setShowConfetti(false);
  };

  if (gameState === 'finished') {
    return (
      <div className="relative">
        {showConfetti && <Confetti />}
        <Card className="text-center p-6">
          <Trophy className="w-16 h-16 text-yellow-400 mx-auto mb-4" />
          <h2 className="text-3xl font-bold mb-2">Quiz Complete!</h2>
          <p className="text-muted-foreground mb-6 text-lg">You've answered all the questions. Well done!</p>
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
        <CardDescription>Question {currentQuestionIndex + 1} of {shuffledQuestions.length}</CardDescription>
        <CardTitle className="text-xl sm:text-2xl">{currentQuestion.question}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {gameState === 'playing' && (
          <>
            <Textarea
              placeholder="Type your answer here..."
              value={userAnswer}
              onChange={(e) => setUserAnswer(e.target.value)}
              rows={3}
            />
            <Button onClick={handleCheckAnswer} className="w-full">Check Answer</Button>
          </>
        )}

        {gameState === 'correct' && (
          <Alert variant="default" className="bg-green-100 dark:bg-green-900/30 border-green-500">
            <CheckCircle className="h-5 w-5 text-green-500" />
            <AlertTitle className="text-green-700 dark:text-green-400">Correct!</AlertTitle>
            <AlertDescription className="text-green-700 dark:text-green-400">
              Great job! Loading next question...
            </AlertDescription>
          </Alert>
        )}
        
        {gameState === 'incorrect' && (
          <div className="space-y-4">
            <Alert variant="destructive">
              <XCircle className="h-5 w-5" />
              <AlertTitle>Incorrect</AlertTitle>
              <AlertDescription>
                That's not quite right. The correct answer is: <strong className="font-bold">{currentQuestion.answer}</strong>
                <br />
                Please type the correct answer 5 times to practice.
              </AlertDescription>
            </Alert>
            
            {incorrectAttempts >= 2 && (
              <Alert variant="default" className="bg-blue-100 dark:bg-blue-900/30 border-blue-500">
                <Lightbulb className="h-5 w-5 text-blue-500" />
                <AlertTitle className="text-blue-700 dark:text-blue-400">Hint</AlertTitle>
                <AlertDescription className="text-blue-700 dark:text-blue-400">
                  Double-check your spelling and make sure you answered the question correctly. The correct answer is <strong className="font-bold">{currentQuestion.answer}</strong>.
                </AlertDescription>
              </Alert>
            )}

            <div className="space-y-2">
               <p className="text-sm font-medium text-center">Practice {practiceCount} of 5</p>
               <Progress value={practiceCount * 20} className="w-full" />
              <Textarea
                placeholder={`Type "${currentQuestion.answer}" here`}
                value={practiceInput}
                onChange={(e) => setPracticeInput(e.target.value)}
                rows={1}
                onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && (e.preventDefault(), handlePracticeSubmit())}
              />
              <Button onClick={handlePracticeSubmit} className="w-full">Submit Practice</Button>
            </div>
            
            <Button variant="outline" onClick={handleNextQuestion} className="w-full">
              Skip Question
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
