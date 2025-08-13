
'use client';

import { useState, useMemo, useEffect, useCallback } from 'react';
import { questions, type Question } from '@/lib/questions';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { RefreshCw, Trophy } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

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

    const chartData = Object.entries(categoryScores).map(([name, scores]) => ({
      name,
      percentage: Math.round((scores.correct / scores.total) * 100),
    }));

    const totalCorrect = answers.filter(a => a.isCorrect).length;
    const totalQuestions = answers.length;
    const overallPercentage = totalQuestions > 0 ? Math.round((totalCorrect / totalQuestions) * 100) : 0;

    let grade = 'Fail';
    if (overallPercentage >= 90) grade = 'A';
    else if (overallPercentage >= 80) grade = 'B';
    else if (overallPercentage >= 70) grade = 'C';
    else if (overallPercentage >= 60) grade = 'D';

    return { chartData, overallPercentage, grade, totalCorrect, totalQuestions };
  }, [gameState, answers]);

  if (gameState === 'finished' && results) {
    return (
      <Card className="p-4 sm:p-6">
        <CardHeader className="text-center p-2 sm:p-4">
          <Trophy className="w-12 h-12 sm:w-16 sm:h-16 text-yellow-400 mx-auto mb-4" />
          <CardTitle className="text-2xl sm:text-3xl font-bold">Test Complete!</CardTitle>
          <CardDescription className="text-base sm:text-lg text-muted-foreground mt-2">
            You answered <span className="font-bold text-primary">{results.totalCorrect}</span> out of <span className="font-bold text-primary">{results.totalQuestions}</span> questions correctly.
            <br/>
            Your score is <span className="font-bold text-primary">{results.overallPercentage}%</span> and your grade is <span className="font-bold text-primary">{results.grade}</span>.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-64 sm:h-80 w-full mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={results.chartData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis unit="%" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'hsl(var(--background))',
                    borderColor: 'hsl(var(--border))',
                  }}
                />
                <Legend />
                <Bar dataKey="percentage" fill="hsl(var(--primary))" name="Score by Category (%)" />
              </BarChart>
            </ResponsiveContainer>
          </div>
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
