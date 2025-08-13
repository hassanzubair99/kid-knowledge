
'use client';

import { useState, useMemo, useEffect, useCallback } from 'react';
import { questions, type Question } from '@/lib/questions';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { RefreshCw, Trophy } from 'lucide-react';
import { Table, TableBody, TableCell, TableFooter, TableHead, TableHeader, TableRow } from '@/components/ui/table';

type GameState = 'playing' | 'finished';

interface Answer {
  question: Question;
  userAnswer: string;
  isCorrect: boolean;
}

const shuffleArray = <T,>(array: T[]): T[] => {
  return [...array].sort(() => Math.random() - 0.5);
};

const TEST_LENGTH = 20;

export function TestGame() {
  const [gameState, setGameState] = useState<GameState>('playing');
  const [testQuestions, setTestQuestions] = useState<Question[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswer, setUserAnswer] = useState('');
  const [answers, setAnswers] = useState<Answer[]>([]);

  useEffect(() => {
    setTestQuestions(shuffleArray(questions).slice(0, TEST_LENGTH));
  }, []);

  const currentQuestion = useMemo(() => testQuestions[currentQuestionIndex], [testQuestions, currentQuestionIndex]);

  const handleSubmitAnswer = () => {
    if (!currentQuestion) return;

    const isCorrect = userAnswer.trim().toLowerCase() === currentQuestion.answer.toLowerCase();
    
    setAnswers(prev => [...prev, { question: currentQuestion, userAnswer, isCorrect }]);
    
    if (currentQuestionIndex < testQuestions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
      setUserAnswer('');
    } else {
      setGameState('finished');
    }
  };

  const restartGame = () => {
    setTestQuestions(shuffleArray(questions).slice(0, TEST_LENGTH));
    setCurrentQuestionIndex(0);
    setAnswers([]);
    setUserAnswer('');
    setGameState('playing');
  };

  const results = useMemo(() => {
    if (gameState !== 'finished') return null;

    const categoryScores: { [key: string]: { correct: number; total: number } } = {};

    answers.forEach(answer => {
      const category = answer.question.category;
      if (!categoryScores[category]) {
        categoryScores[category] = { correct: 0, total: 0 };
      }
      categoryScores[category].total++;
      if (answer.isCorrect) {
        categoryScores[category].correct++;
      }
    });

    const getGrade = (percentage: number) => {
        if (percentage >= 95) return 'A+';
        if (percentage >= 90) return 'A';
        if (percentage >= 85) return 'B+';
        if (percentage >= 80) return 'B';
        if (percentage >= 75) return 'C+';
        if (percentage >= 70) return 'C';
        if (percentage >= 60) return 'D';
        return 'Fail';
    }

    const reportData = Object.entries(categoryScores).map(([name, scores]) => {
        const percentage = Math.round((scores.correct / scores.total) * 100);
        return {
            name,
            score: `${scores.correct}/${scores.total}`,
            percentage: `${percentage}%`,
            grade: getGrade(percentage)
        }
    });

    const totalCorrect = answers.filter(a => a.isCorrect).length;
    const totalQuestions = answers.length;
    const overallPercentage = totalQuestions > 0 ? Math.round((totalCorrect / totalQuestions) * 100) : 0;
    const overallGrade = getGrade(overallPercentage);

    return { reportData, overallPercentage, overallGrade, totalCorrect, totalQuestions };
  }, [gameState, answers]);

  if (gameState === 'finished' && results) {
    return (
      <Card className="p-2 sm:p-4">
        <CardHeader className="text-center p-2 sm:p-4">
          <Trophy className="w-12 h-12 sm:w-16 sm:h-16 text-yellow-400 mx-auto mb-4" />
          <CardTitle className="text-2xl sm:text-3xl font-bold">Test Complete!</CardTitle>
          <CardDescription className="text-base sm:text-lg text-muted-foreground mt-2">
            Here is your detailed report card.
          </CardDescription>
        </CardHeader>
        <CardContent>
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead className="font-bold">Subject</TableHead>
                        <TableHead className="text-right font-bold">Score</TableHead>
                        <TableHead className="text-right font-bold">Percentage</TableHead>
                        <TableHead className="text-right font-bold">Grade</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {results.reportData.map((row) => (
                        <TableRow key={row.name}>
                            <TableCell className="font-medium">{row.name}</TableCell>
                            <TableCell className="text-right">{row.score}</TableCell>
                            <TableCell className="text-right">{row.percentage}</TableCell>
                            <TableCell className="text-right font-semibold">{row.grade}</TableCell>
                        </TableRow>
                    ))}
                </TableBody>
                <TableFooter>
                    <TableRow className="bg-muted/50">
                        <TableHead className="font-extrabold text-lg">Grand Total</TableHead>
                        <TableHead className="text-right font-extrabold text-lg">{results.totalCorrect}/{results.totalQuestions}</TableHead>
                        <TableHead className="text-right font-extrabold text-lg">{results.overallPercentage}%</TableHead>
                        <TableHead className="text-right font-extrabold text-lg">{results.overallGrade}</TableHead>
                    </TableRow>
                </TableFooter>
            </Table>
        </CardContent>
        <CardFooter className="flex justify-center mt-4">
            <Button onClick={restartGame}>
                <RefreshCw className="mr-2 h-4 w-4" />
                Play Again
            </Button>
        </CardFooter>
      </Card>
    );
  }

  if (!currentQuestion) {
    return (
        <Card className="text-center p-6">
            <CardTitle>Loading Test...</CardTitle>
            <CardDescription>Please wait a moment.</CardDescription>
        </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <div className='space-y-2'>
            <p className="text-sm font-medium text-center text-muted-foreground">Question {currentQuestionIndex + 1} of {testQuestions.length}</p>
            <Progress value={((currentQuestionIndex + 1) / testQuestions.length) * 100} className="w-full" />
        </div>
        <CardDescription className="pt-4 font-semibold text-base text-center">Category: {currentQuestion.category}</CardDescription>
        <CardTitle className="text-xl sm:text-2xl text-center">{currentQuestion.question}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <Textarea
          placeholder="Type your answer here..."
          value={userAnswer}
          onChange={(e) => setUserAnswer(e.target.value)}
          rows={3}
          onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && (e.preventDefault(), handleSubmitAnswer())}
        />
        <Button onClick={handleSubmitAnswer} className="w-full">Submit Answer</Button>
      </CardContent>
    </Card>
  );
}
