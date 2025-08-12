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
            <Button variant="ghost" size="icon" className="h-14 w-14 bg-white/30 hover:bg-white/50 rounded-full">
              <ArrowLeft className="w-8 h-8 text-white" />
            </Button>
        </Link>
      </div>
      <Card className="w-full max-w-lg border-4 border-white shadow-2xl">
        <CardHeader className="text-center">
          <CardTitle className="text-5xl">Math Quiz!</CardTitle>
          <CardDescription className="text-xl">
            Choose your challenge
          </CardDescription>
        </CardHeader>
        <form onSubmit={handleSubmit}>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="grade" className="text-2xl">Grade Level</Label>
              <Input
                id="grade"
                type="number"
                value={gradeLevel}
                onChange={(e) => setGradeLevel(e.target.value)}
                min="1"
                max="8"
                className="text-2xl h-14"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="topic" className="text-2xl">Topic</Label>
              <Select value={topic} onValueChange={setTopic}>
                <SelectTrigger id="topic" className="text-2xl h-14">
                  <SelectValue placeholder="Select topic" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="addition" className="text-xl">Addition</SelectItem>
                  <SelectItem value="subtraction" className="text-xl">Subtraction</SelectItem>
                  <SelectItem value="multiplication" className="text-xl">Multiplication</SelectItem>
                  <SelectItem value="division" className="text-xl">Division</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="difficulty" className="text-2xl">Difficulty</Label>
              <Select value={difficulty} onValueChange={setDifficulty}>
                <SelectTrigger id="difficulty" className="text-2xl h-14">
                  <SelectValue placeholder="Select difficulty" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="easy" className="text-xl">Easy</SelectItem>
                  <SelectItem value="medium" className="text-xl">Medium</SelectItem>
                  <SelectItem value="hard" className="text-xl">Hard</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
          <CardFooter>
            <Button type="submit" className="w-full h-16 text-3xl">
              Start Quiz
            </Button>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
}
