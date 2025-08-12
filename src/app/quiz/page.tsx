'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function QuizSetupPage() {
  const router = useRouter();
  const [gradeLevel, setGradeLevel] = useState('3');
  const [topic, setTopic] = useState('addition');
  const [difficulty, setDifficulty] = useState('easy');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    router.push(`/quiz/start?gradeLevel=${gradeLevel}&topic=${topic}&difficulty=${difficulty}`);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4">
      <div className="absolute top-4 left-4">
        <Link href="/" passHref>
            <Button variant="outline" size="icon" className="h-12 w-12 rounded-full">
              <ArrowLeft className="w-6 h-6" />
            </Button>
        </Link>
      </div>
      <Card className="w-full max-w-md">
        <CardHeader className="text-center space-y-2">
          <CardTitle className="text-3xl sm:text-4xl">Math Quiz</CardTitle>
          <CardDescription className="text-base sm:text-lg text-muted-foreground pt-1">
            Configure your quiz and start learning!
          </CardDescription>
        </CardHeader>
        <form onSubmit={handleSubmit}>
          <CardContent className="space-y-4 sm:space-y-6">
            <div className="space-y-2">
              <Label htmlFor="grade" className="text-base">Grade Level</Label>
              <Input
                id="grade"
                type="number"
                value={gradeLevel}
                onChange={(e) => setGradeLevel(e.target.value)}
                min="1"
                max="8"
                className="text-base h-11 sm:h-12"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="topic" className="text-base">Topic</Label>
              <Select value={topic} onValueChange={setTopic}>
                <SelectTrigger id="topic" className="text-base h-11 sm:h-12">
                  <SelectValue placeholder="Select topic" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="addition">Addition</SelectItem>
                  <SelectItem value="subtraction">Subtraction</SelectItem>
                  <SelectItem value="multiplication">Multiplication</SelectItem>
                  <SelectItem value="division">Division</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="difficulty" className="text-base">Difficulty</Label>
              <Select value={difficulty} onValueChange={setDifficulty}>
                <SelectTrigger id="difficulty" className="text-base h-11 sm:h-12">
                  <SelectValue placeholder="Select difficulty" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="easy">Easy</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="hard">Hard</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
          <CardFooter>
            <Button type="submit" className="w-full h-12 sm:h-14 text-lg">
              Start Quiz
            </Button>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
}
