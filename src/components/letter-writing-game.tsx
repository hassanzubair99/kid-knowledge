
'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { checkLetter, type LetterCheckerOutput } from '@/app/letter-writing/actions';
import { Wand2, ArrowLeft } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';
import { Spinner } from './spinner';
import { markActivityAsCompleted } from '@/lib/activity-tracker';

const topics = [
  'Write a letter to your favorite superhero.',
  'Write a thank-you letter to a family member.',
  'Write a letter to a friend about your last holiday.',
  'Write a letter to your future self.',
  'Write a letter to the principal asking for a new playground.',
  'Write a letter inviting a friend to your birthday party.',
  'Write a letter to an author whose book you love.',
  'Write a letter describing your favorite animal to a zoo.',
  'Write a letter to a friend who moved to another city.',
  'Write a letter about your dream job.',
];

type GameState = 'selecting' | 'writing' | 'loading' | 'feedback';

export function LetterWritingGame() {
  const [gameState, setGameState] = useState<GameState>('selecting');
  const [selectedTopic, setSelectedTopic] = useState('');
  const [letterContent, setLetterContent] = useState('');
  const [feedback, setFeedback] = useState<LetterCheckerOutput | null>(null);

  const handleSelectTopic = (topic: string) => {
    setSelectedTopic(topic);
    setGameState('writing');
  };

  const handleBack = () => {
    setGameState('selecting');
    setLetterContent('');
    setFeedback(null);
  };
  
  const handleCheckLetter = async () => {
    setGameState('loading');
    const result = await checkLetter({ topic: selectedTopic, letter: letterContent });
    if (result.success) {
      setFeedback(result.data);
      markActivityAsCompleted('letter-writing');
    } else {
      // Handle error case, maybe show a toast
      console.error(result.error);
      setFeedback({
        feedback: "Sorry, I couldn't check your letter right now. Please try again.",
        isFormatCorrect: false,
        spellingGrammarMistakes: [],
      });
    }
    setGameState('feedback');
  };

  if (gameState === 'selecting') {
    return (
      <div className="space-y-4">
        <CardTitle className='text-center pb-4'>Choose a Topic to Write About</CardTitle>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {topics.map((topic) => (
            <Button
              key={topic}
              variant="outline"
              className="h-auto whitespace-normal text-base p-4 justify-start"
              onClick={() => handleSelectTopic(topic)}
            >
              {topic}
            </Button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <Button onClick={handleBack} variant="ghost" className="pl-0">
        <ArrowLeft className="mr-2 h-4 w-4" />
        Back to Topics
      </Button>

      <Card>
        <CardHeader>
          <CardTitle>Your Topic</CardTitle>
          <CardDescription>{selectedTopic}</CardDescription>
        </CardHeader>
        <CardContent>
          <Textarea
            placeholder="Dear [Recipient],&#10;&#10;...&#10;&#10;Sincerely,&#10;[Your Name]"
            value={letterContent}
            onChange={(e) => setLetterContent(e.target.value)}
            rows={15}
            disabled={gameState === 'loading' || gameState === 'feedback'}
          />
        </CardContent>
        <CardFooter>
          {gameState === 'writing' && (
            <Button onClick={handleCheckLetter} className="w-full" disabled={letterContent.length < 10}>
              <Wand2 className="mr-2 h-4 w-4" />
              Check My Letter
            </Button>
          )}
        </CardFooter>
      </Card>
      
      {gameState === 'loading' && (
        <div className="flex flex-col items-center justify-center gap-2 text-muted-foreground p-8">
          <Spinner />
          <p className="text-lg mt-4">AI is checking your letter...</p>
        </div>
      )}

      {gameState === 'feedback' && feedback && (
        <Card>
            <CardHeader>
                <CardTitle>AI Feedback</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                <Alert variant={feedback.isFormatCorrect ? 'default' : 'destructive'} className={`${feedback.isFormatCorrect ? 'bg-green-100 dark:bg-green-900/30 border-green-500' : ''}`}>
                    <AlertTitle>Letter Format</AlertTitle>
                    <AlertDescription>
                        {feedback.isFormatCorrect ? "Great job on the letter format!" : "The letter format could be improved. Remember to include a greeting, body, and closing."}
                    </AlertDescription>
                </Alert>

                <p className="font-semibold">General Feedback:</p>
                <p className="whitespace-pre-wrap">{feedback.feedback}</p>

                {feedback.spellingGrammarMistakes.length > 0 && (
                    <div>
                        <p className="font-semibold mt-4">Spelling & Grammar Suggestions:</p>
                        <ul className="list-disc pl-5 space-y-2 mt-2">
                           {feedback.spellingGrammarMistakes.map((mistake, index) => (
                                <li key={index}>
                                    <span className="font-mono bg-muted p-1 rounded-md text-red-500">{mistake.mistake}</span>
                                    <span className='mx-2'>-&gt;</span>
                                    <span>{mistake.suggestion}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                )}
                 <Button onClick={() => setGameState('writing')} className="w-full mt-4">
                    Continue Editing
                </Button>
            </CardContent>
        </Card>
      )}

    </div>
  );
}
