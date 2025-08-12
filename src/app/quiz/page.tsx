'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Divide, Minus, Plus, X } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const topics = [
  { name: 'addition', icon: <Plus className="w-12 h-12 sm:w-16 sm:h-16" /> },
  { name: 'subtraction', icon: <Minus className="w-12 h-12 sm:w-16 sm:h-16" /> },
  { name: 'multiplication', icon: <X className="w-12 h-12 sm:w-16 sm:h-16" /> },
  { name: 'division', icon: <Divide className="w-12 h-12 sm:w-16 sm:h-16" /> },
];

const classes = [
  { value: 'kg1', label: 'KG1' },
  { value: '1', label: 'Class 1' },
  { value: '2', label: 'Class 2' },
  { value: '3', label: 'Class 3' },
  { value: '4', label: 'Class 4' },
  { value: '5', label: 'Class 5' },
];

export default function QuizTopicSelectionPage() {
  const [selectedClasses, setSelectedClasses] = useState<{ [key: string]: string }>({
    addition: 'kg1',
    subtraction: 'kg1',
    multiplication: 'kg1',
    division: 'kg1',
  });

  const handleClassChange = (topicName: string, value: string) => {
    setSelectedClasses(prev => ({ ...prev, [topicName]: value }));
  };

  return (
    <div className="flex flex-col items-center min-h-screen p-4 sm:p-6 md:p-8 w-full">
      <header className="w-full max-w-4xl grid grid-cols-[auto_1fr_auto] items-center gap-4 mb-8">
        <Link href="/" passHref>
          <Button variant="outline" size="icon" className="h-10 w-10 sm:h-12 sm:w-12 rounded-full">
            <ArrowLeft className="w-5 h-5 sm:w-6 sm:h-6" />
          </Button>
        </Link>
        <h1 className="text-2xl sm:text-4xl md:text-5xl font-bold text-foreground text-center truncate">
          Choose a Topic
        </h1>
        <div className="w-10 sm:w-12" />
      </header>
      <main className="w-full max-w-4xl">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
          {topics.map((topic) => (
            <Card key={topic.name} className="h-full bg-card border-2 border-border/20 transition-all duration-300 hover:border-primary/50 hover:shadow-2xl hover:shadow-primary/10 flex flex-col justify-between p-4">
              <div className="flex flex-col items-center justify-center text-center gap-4">
                  <div className="text-primary">
                    {topic.icon}
                  </div>
                  <span className="font-semibold capitalize text-xl sm:text-2xl text-foreground">{topic.name}</span>
              </div>
              <div className="mt-4 flex flex-col gap-4">
                <Select
                  value={selectedClasses[topic.name]}
                  onValueChange={(value) => handleClassChange(topic.name, value)}
                >
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select Class" />
                  </SelectTrigger>
                  <SelectContent>
                    {classes.map((c) => (
                      <SelectItem key={c.value} value={c.value}>{c.label}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Link href={`/quiz/start?topic=${topic.name}&class=${selectedClasses[topic.name]}`} className="w-full">
                  <Button className="w-full" size="lg">Start Quiz</Button>
                </Link>
              </div>
            </Card>
          ))}
        </div>
      </main>
    </div>
  );
}
