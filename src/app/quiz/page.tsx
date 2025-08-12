'use client';

import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Divide, Minus, Plus, X } from 'lucide-react';

const topics = [
  { name: 'addition', icon: <Plus className="w-12 h-12 sm:w-16 sm:h-16" />, href: '/quiz/start?topic=addition' },
  { name: 'subtraction', icon: <Minus className="w-12 h-12 sm:w-16 sm:h-16" />, href: '/quiz/start?topic=subtraction' },
  { name: 'multiplication', icon: <X className="w-12 h-12 sm:w-16 sm:h-16" />, href: '/quiz/start?topic=multiplication' },
  { name: 'division', icon: <Divide className="w-12 h-12 sm:w-16 sm:h-16" />, href: '/quiz/start?topic=division' },
];

export default function QuizTopicSelectionPage() {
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
      <main className="w-full max-w-2xl">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
          {topics.map((topic) => (
            <Link href={topic.href} key={topic.name} className="group">
              <Card className="h-full bg-card border-2 border-border/20 transition-all duration-300 hover:border-primary/50 hover:shadow-2xl hover:shadow-primary/10 hover:-translate-y-2 flex flex-col items-center justify-center aspect-square">
                <CardContent className="p-2 sm:p-4 flex flex-col items-center justify-center text-center gap-2 sm:gap-4">
                  <div className="text-primary group-hover:scale-110 transition-transform">
                    {topic.icon}
                  </div>
                  <span className="font-semibold capitalize text-base sm:text-lg text-foreground">{topic.name}</span>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}
