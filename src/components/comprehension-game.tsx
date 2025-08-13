
'use client';

import { useState } from 'react';
import { comprehensions, type Comprehension } from '@/lib/comprehensions';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { CheckCircle, XCircle, RefreshCw, Trophy, BookOpen, ChevronLeft } from 'lucide-react';
import { Progress } from '@/components/ui/progress';
import { markActivityAsCompleted } from '@/lib/activity-tracker';
import { Confetti } from './confetti';


type GameState = 'selecting' | 'answering' | 'incorrect' | 'correct' | 'finished';

export function ComprehensionGame() {
  const [gameState, setGameState] = useState<GameState>('selecting');
  const [selectedStory, setSelectedStory] = useState<Comprehension | null>(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswer, setUserAnswer] = useState('');
  const [practiceInput, setPracticeInput] = useState('');
  const [practiceCount, setPracticeCount] = useState(0);
  const [showConfetti, setShowConfetti] = useState(false);

  const currentQuestion = selectedStory?.questions[currentQuestionIndex];

  const handleSelectStory = (story: Comprehension) => {
    setSelectedStory(story);
    setGameState('answering');
    setCurrentQuestionIndex(0);
    resetStateForNextQuestion();
  };
  
  const backToSelection = () => {
    setGameState('selecting');
    setSelectedStory(null);
    setCurrentQuestionIndex(0);
  }

  const handleCheckAnswer = () => {
    if (!currentQuestion) return;
    const isCorrect = userAnswer.trim().toLowerCase() === currentQuestion.answer.toLowerCase();
    if (isCorrect) {
      setGameState('correct');
      setTimeout(() => {
        handleNextQuestion();
      }, 1500);
    } else {
      setGameState('incorrect');
    }
  };

  const handleNextQuestion = () => {
    if (selectedStory && currentQuestionIndex < selectedStory.questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
      resetStateForNextQuestion();
    } else {
      setGameState('finished');
      markActivityAsCompleted('comprehension');
      setShowConfetti(true);
    }
  };

  const handlePracticeSubmit = () => {
    if (!currentQuestion) return;
    if (practiceInput.trim().toLowerCase() === currentQuestion.answer.toLowerCase()) {
      const newCount = practiceCount + 1;
      setPracticeCount(newCount);
      setPracticeInput('');
      if (newCount >= 3) {
        handleNextQuestion();
      }
    }
  };
  
  const resetStateForNextQuestion = () => {
      setGameState('answering');
      setUserAnswer('');
      setPracticeInput('');
      setPracticeCount(0);
  }

  const restartGame = () => {
    setGameState('selecting');
    setSelectedStory(null);
    setCurrentQuestionIndex(0);
    resetStateForNextQuestion();
    setShowConfetti(false);
  };

  if (gameState === 'selecting') {
    return (
        <div className="space-y-4">
            {comprehensions.map(story => (
                <Card key={story.title} className="cursor-pointer hover:border-primary" onClick={() => handleSelectStory(story)}>
                    <CardHeader>
                        <CardTitle>{story.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-muted-foreground line-clamp-2">{story.passage}</p>
                    </CardContent>
                </Card>
            ))}
        </div>
    );
  }
  
  if (gameState === 'finished') {
    return (
      <div className="relative">
        {showConfetti && <Confetti />}
        <Card className="text-center p-6">
          <Trophy className="w-16 h-16 text-yellow-400 mx-auto mb-4" />
          <h2 className="text-3xl font-bold mb-2">Story Complete!</h2>
          <p className="text-muted-foreground mb-6 text-lg">You've answered all the questions for "{selectedStory?.title}". Well done!</p>
          <div className="flex flex-col sm:flex-row gap-2 justify-center">
              <Button onClick={restartGame}>
                <RefreshCw className="mr-2 h-4 w-4" />
                Choose Another Story
              </Button>
              <Button variant="outline" onClick={backToSelection}>
                  <ChevronLeft className="mr-2 h-4 w-4" /> Back to Selection
              </Button>
          </div>
        </Card>
      </div>
    );
  }
  
  if (!selectedStory || !currentQuestion) {
      return (
        <div className="text-center">
            <p>Loading story...</p>
            <Button variant="link" onClick={backToSelection}>Go back</Button>
        </div>
      );
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <button onClick={backToSelection} className="text-sm font-medium text-primary hover:underline flex items-center mb-2">
            <ChevronLeft className="w-4 h-4 mr-1"/> Back to Stories
          </button>
          <CardTitle>{selectedStory.title}</CardTitle>
        </CardHeader>
        <CardContent className="whitespace-pre-line max-h-60 overflow-y-auto">
          <p>{selectedStory.passage}</p>
        </CardContent>
      </Card>
    
      <Card>
        <CardHeader>
            <p className="text-sm font-medium text-center text-muted-foreground">Question {currentQuestionIndex + 1} of {selectedStory.questions.length}</p>
            <Progress value={((currentQuestionIndex + 1) / selectedStory.questions.length) * 100} className="w-full" />
            <CardTitle className="text-xl sm:text-2xl pt-4">{currentQuestion.question}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {gameState === 'answering' && (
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
                  Please type the correct answer 3 times to practice.
                </AlertDescription>
              </Alert>

              <div className="space-y-2">
                 <p className="text-sm font-medium text-center">Practice {practiceCount} of 3</p>
                 <Progress value={(practiceCount / 3) * 100} className="w-full" />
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
    </div>
  );
}
