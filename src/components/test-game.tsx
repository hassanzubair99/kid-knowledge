
'use client';

import { useState, useMemo, useEffect, useCallback } from 'react';
import { questions as knowledgeQuestions, type Question as KnowledgeQuestion } from '@/lib/questions';
import { grammarQuestions, type GrammarQuestion } from '@/lib/grammar-questions';
import { comprehensions, type Comprehension } from '@/lib/comprehensions';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { RefreshCw, Trophy, Timer } from 'lucide-react';
import { Table, TableBody, TableCell, TableFooter, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Confetti } from './confetti';
import { markActivityAsCompleted } from '@/lib/activity-tracker';
import { Bar, BarChart, CartesianGrid, XAxis, YAxis, ResponsiveContainer, LabelList } from 'recharts';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';


type GameState = 'playing' | 'finished';

// Union type for all possible question formats
type TestQuestion = 
    | (KnowledgeQuestion & { questionType: 'knowledge' })
    | (GrammarQuestion & { questionType: 'grammar' })
    | {
        questionType: 'comprehension';
        passage: string;
        title: string;
        question: string;
        answer: string;
        category: 'Comprehension';
      }
    | {
        questionType: 'math';
        question: string;
        answer: string;
        category: 'Mathematics';
      };


interface Answer {
  question: TestQuestion;
  userAnswer: string;
  isCorrect: boolean;
}

const shuffleArray = <T,>(array: T[]): T[] => {
  return [...array].sort(() => Math.random() - 0.5);
};

const TEST_LENGTH = 20; // Reduced for better demo experience
const TEST_DURATION_SECONDS = 2 * 60 * 60; // 2 hours

function generateMathQuestion(): TestQuestion {
    const num1 = Math.floor(Math.random() * 50) + 1;
    const num2 = Math.floor(Math.random() * 50) + 1;
    const operations = ['+', '-', '×', '÷'];
    const operation = operations[Math.floor(Math.random() * operations.length)];
    let question = '';
    let answer = 0;

    switch (operation) {
        case '+':
            question = `${num1} + ${num2} = ?`;
            answer = num1 + num2;
            break;
        case '-':
            const [n1, n2] = num1 > num2 ? [num1, num2] : [num2, num1];
            question = `${n1} - ${n2} = ?`;
            answer = n1 - n2;
            break;
        case '×':
            const m1 = Math.floor(Math.random() * 12) + 1;
            const m2 = Math.floor(Math.random() * 12) + 1;
            question = `${m1} × ${m2} = ?`;
            answer = m1 * m2;
            break;
        case '÷':
            const d2 = Math.floor(Math.random() * 11) + 2;
            const res = Math.floor(Math.random() * 11) + 2;
            const d1 = d2 * res;
            question = `${d1} ÷ ${d2} = ?`;
            answer = res;
            break;
    }
    
    return {
        questionType: 'math',
        question,
        answer: answer.toString(),
        category: 'Mathematics'
    };
}


export function TestGame() {
  const [testQuestions, setTestQuestions] = useState<TestQuestion[]>([]);
  const [gameState, setGameState] = useState<GameState>('playing');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswer, setUserAnswer] = useState('');
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [timeLeft, setTimeLeft] = useState(TEST_DURATION_SECONDS);

  const generateAndSetQuestions = useCallback(() => {
    // Combine all question types
    const allKnowledgeQuestions: TestQuestion[] = knowledgeQuestions.map(q => ({...q, questionType: 'knowledge'}));
    const allGrammarQuestions: TestQuestion[] = grammarQuestions.map(q => ({...q, questionType: 'grammar', question: q.question.replace('____', `(${q.verb})`)}));
    const allComprehensionQuestions: TestQuestion[] = comprehensions.flatMap(story => 
        story.questions.map(q => ({
            ...q,
            questionType: 'comprehension' as const,
            passage: story.passage,
            title: story.title,
            category: 'Comprehension'
        }))
    );
    const allMathQuestions: TestQuestion[] = Array.from({ length: 20 }, generateMathQuestion);

    const combinedQuestions = [
        ...allKnowledgeQuestions,
        ...allGrammarQuestions,
        ...allComprehensionQuestions,
        ...allMathQuestions,
    ];
    
    setTestQuestions(shuffleArray(combinedQuestions).slice(0, TEST_LENGTH));
  }, []);

  useEffect(() => {
    generateAndSetQuestions();
  }, [generateAndSetQuestions]);

  const finishTest = useCallback(() => {
    setGameState('finished');
    markActivityAsCompleted('final-test');
  }, []);
  
  useEffect(() => {
    if (gameState !== 'playing' || timeLeft <= 0) {
      if(timeLeft <= 0 && gameState === 'playing') {
        finishTest();
      }
      return;
    }

    const timerId = setInterval(() => {
      setTimeLeft(prevTime => prevTime - 1);
    }, 1000);

    return () => clearInterval(timerId);
  }, [gameState, timeLeft, finishTest]);


  const currentQuestion = useMemo(() => testQuestions[currentQuestionIndex], [testQuestions, currentQuestionIndex]);

  const handleSubmitAnswer = useCallback(() => {
    if (!currentQuestion) return;

    const isCorrect = userAnswer.trim().toLowerCase() === currentQuestion.answer.toLowerCase();
    
    setAnswers(prev => [...prev, { question: currentQuestion, userAnswer, isCorrect }]);
    
    if (currentQuestionIndex < testQuestions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
      setUserAnswer('');
    } else {
      finishTest();
    }
  }, [currentQuestion, userAnswer, currentQuestionIndex, testQuestions.length, finishTest]);

  const restartGame = () => {
    generateAndSetQuestions();
    setCurrentQuestionIndex(0);
    setAnswers([]);
    setUserAnswer('');
    setTimeLeft(TEST_DURATION_SECONDS);
    setGameState('playing');
  };
  
  const formatTime = (seconds: number) => {
    const h = Math.floor(seconds / 3600).toString().padStart(2, '0');
    const m = Math.floor((seconds % 3600) / 60).toString().padStart(2, '0');
    const s = (seconds % 60).toString().padStart(2, '0');
    return `${h}:${m}:${s}`;
  };

  const results = useMemo(() => {
    if (gameState !== 'finished') return null;

    const categoryScores: { [key: string]: { correct: number; total: number } } = {};
    const grammarCategoryScores: { [key: string]: { correct: number; total: number } } = {};

    answers.forEach(answer => {
      const category = answer.question.category;
      if (!categoryScores[category]) {
        categoryScores[category] = { correct: 0, total: 0 };
      }
      categoryScores[category].total++;
      if (answer.isCorrect) {
        categoryScores[category].correct++;
      }
      
      // Separate tense scores for grammar
      if (answer.question.questionType === 'grammar') {
        const tense = answer.question.tense;
        if(!grammarCategoryScores[tense]) {
            grammarCategoryScores[tense] = { correct: 0, total: 0 };
        }
        grammarCategoryScores[tense].total++;
        if (answer.isCorrect) {
            grammarCategoryScores[tense].correct++;
        }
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
    
    const calculateReportData = (scores: { [key: string]: { correct: number; total: number } }) => {
        return Object.entries(scores).map(([name, scoreData]) => {
            const percentage = scoreData.total > 0 ? Math.round((scoreData.correct / scoreData.total) * 100) : 0;
            return {
                name,
                score: `${scoreData.correct}/${scoreData.total}`,
                percentage: `${percentage}%`,
                percentageValue: percentage,
                grade: getGrade(percentage)
            }
        });
    }

    const reportData = calculateReportData(categoryScores);
    const grammarReportData = calculateReportData(grammarCategoryScores);


    const totalCorrect = answers.filter(a => a.isCorrect).length;
    const totalQuestions = answers.length;
    const answeredQuestions = answers.length;
    const overallPercentage = answeredQuestions > 0 ? Math.round((totalCorrect / answeredQuestions) * 100) : 0;
    const overallGrade = getGrade(overallPercentage);

    const chartData = reportData.map(item => ({ name: item.name, value: item.percentageValue, fill: `hsl(var(--chart-${(reportData.indexOf(item) % 5) + 1}))` }));

    return { reportData, grammarReportData, chartData, overallPercentage, overallGrade, totalCorrect, totalQuestions: answeredQuestions, allQuestions: testQuestions.length };
  }, [gameState, answers, testQuestions.length]);

  if (gameState === 'finished' && results) {
    return (
      <div className="relative w-full max-w-4xl space-y-6">
        <Confetti />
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
                      {results.grammarReportData.map((row) => (
                           <TableRow key={row.name}>
                              <TableCell className="font-medium pl-8 text-sm text-muted-foreground">└ {row.name}</TableCell>
                              <TableCell className="text-right text-sm text-muted-foreground">{row.score}</TableCell>
                              <TableCell className="text-right text-sm text-muted-foreground">{row.percentage}</TableCell>
                              <TableCell className="text-right font-semibold text-sm text-muted-foreground">{row.grade}</TableCell>
                          </TableRow>
                      ))}
                  </TableBody>
                  <TableFooter>
                      <TableRow className="bg-muted/50">
                          <TableHead className="font-extrabold text-lg">Grand Total ({results.totalQuestions}/{results.allQuestions} answered)</TableHead>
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

        <Card>
            <CardHeader>
                <CardTitle>Performance Breakdown</CardTitle>
                <CardDescription>This chart shows your percentage score in each subject. Lower bars indicate areas that may need more practice.</CardDescription>
            </CardHeader>
            <CardContent>
                 <ChartContainer config={{}} className="h-[250px] sm:h-[300px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={results.chartData} layout="vertical" margin={{ left: 10, right: 30 }}>
                             <CartesianGrid horizontal={false} />
                             <XAxis type="number" domain={[0, 100]} tickFormatter={(value) => `${value}%`} />
                             <YAxis dataKey="name" type="category" width={110} tickLine={false} axisLine={false} />
                             <ChartTooltip
                                content={<ChartTooltipContent />}
                              />
                             <Bar dataKey="value" radius={5}>
                                <LabelList dataKey="value" position="right" offset={8} className="fill-foreground font-semibold" formatter={(value: number) => `${value}%`} />
                             </Bar>
                        </BarChart>
                    </ResponsiveContainer>
                </ChartContainer>
            </CardContent>
        </Card>

      </div>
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
    <Card className="w-full max-w-4xl">
      <CardHeader>
        <div className='flex flex-col sm:flex-row justify-between items-center gap-4'>
            <div className="flex items-center gap-2 text-lg font-semibold text-primary">
                <Timer className="w-6 h-6"/>
                <span>{formatTime(timeLeft)}</span>
            </div>
            <div className='text-right'>
                <p className="text-sm font-medium text-muted-foreground">Question {currentQuestionIndex + 1} of {testQuestions.length}</p>
                <Progress value={((currentQuestionIndex + 1) / testQuestions.length) * 100} className="w-full sm:w-32 mt-1" />
            </div>
        </div>
        <CardDescription className="pt-4 font-semibold text-base text-center">Category: {currentQuestion.category} {currentQuestion.questionType === 'grammar' && `(${currentQuestion.tense})`}</CardDescription>
        
        {currentQuestion.questionType === 'comprehension' && (
            <Card className="mt-4 max-h-48 overflow-y-auto">
                <CardHeader>
                    <CardTitle className="text-lg">{currentQuestion.title}</CardTitle>
                </CardHeader>
                <CardContent className="whitespace-pre-line text-sm">
                    <p>{currentQuestion.passage}</p>
                </CardContent>
            </Card>
        )}
        
        <CardTitle className="text-xl sm:text-2xl text-center mt-4">{currentQuestion.question}</CardTitle>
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
