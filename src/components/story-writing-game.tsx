
'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { checkStory, type StoryCheckerOutput } from '@/app/story-writing/actions';
import { Wand2, ArrowLeft } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';
import { Spinner } from './spinner';
import { markActivityAsCompleted } from '@/lib/activity-tracker';


const topics = [
  'The day my pet could talk.',
  'A magical adventure in a hidden forest.',
  'If I could travel through time...',
  'A story about a friendly robot who got lost.',
  'My most exciting dream.',
];

type GameState = 'selecting' | 'writing' | 'loading' | 'feedback';

export function StoryWritingGame() {
  const [gameState, setGameState] = useState<GameState>('selecting');
  const [selectedTopic, setSelectedTopic] = useState('');
  const [storyContent, setStoryContent] = useState('');
  const [feedback, setFeedback] = useState<StoryCheckerOutput | null>(null);

  const handleSelectTopic = (topic: string) => {
    setSelectedTopic(topic);
    setGameState('writing');
  };

  const handleBack = () => {
    setGameState('selecting');
    setStoryContent('');
    setFeedback(null);
  };
  
  const handleCheckStory = async () => {
    setGameState('loading');
    const result = await checkStory({ topic: selectedTopic, story: storyContent });
    if (result.success) {
      setFeedback(result.data);
      markActivityAsCompleted('story-writing');
    } else {
      // Handle error case, maybe show a toast
      console.error(result.error);
      setFeedback({
        feedback: "Sorry, I couldn't check your story right now. Please try again.",
        spellingMistakes: [],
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
            placeholder="Once upon a time..."
            value={storyContent}
            onChange={(e) => setStoryContent(e.target.value)}
            rows={15}
            disabled={gameState === 'loading' || gameState === 'feedback'}
          />
        </CardContent>
        <CardFooter>
          {gameState === 'writing' && (
            <Button onClick={handleCheckStory} className="w-full" disabled={storyContent.length < 20}>
              <Wand2 className="mr-2 h-4 w-4" />
              Check My Story
            </Button>
          )}
        </CardFooter>
      </Card>
      
      {gameState === 'loading' && (
        <div className="flex flex-col items-center justify-center gap-2 text-muted-foreground p-8">
          <Spinner />
          <p className="text-lg mt-4">AI is reading your story...</p>
        </div>
      )}

      {gameState === 'feedback' && feedback && (
        <Card>
            <CardHeader>
                <CardTitle>AI Feedback</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                <p className="font-semibold">General Feedback:</p>
                <p className="whitespace-pre-wrap">{feedback.feedback}</p>

                {feedback.spellingMistakes.length > 0 && (
                    <div>
                        <p className="font-semibold mt-4">Spelling Suggestions:</p>
                        <ul className="list-disc pl-5 space-y-2 mt-2">
                           {feedback.spellingMistakes.map((mistake, index) => (
                                <li key={index}>
                                    <span className="font-mono bg-muted p-1 rounded-md text-red-500">{mistake.mistake}</span>
                                    <span className='mx-2'>-&gt;</span>
                                    <span className="font-mono bg-muted p-1 rounded-md text-green-500">{mistake.suggestion}</span>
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
