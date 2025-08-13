
'use client';

import { useState, useMemo, useEffect } from 'react';
import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { UserProfile } from '@/components/user-profile';
import { Calculator, Palette, Hash, CaseSensitive, ArrowRight, SpellCheck, ClipboardList, BookMarked, BookCopy, Mail, PenSquare, Search, CheckCircle2, MessageCircleQuestion } from 'lucide-react';

const activities = [
  {
    id: 'math-quiz',
    title: 'Math Quiz',
    description: 'Challenge yourself with fun math problems.',
    href: '/quiz',
    icon: <Calculator className="w-8 h-8" />,
  },
  {
    id: 'word-problems',
    title: 'Math Word Problems',
    description: 'Solve tricky word problems with AI help.',
    href: '/word-problems',
    icon: <MessageCircleQuestion className="w-8 h-8" />,
  },
  {
    id: 'shape-coloring',
    title: 'Shape Coloring',
    description: 'Unleash your creativity with colorful shapes.',
    href: '/coloring',
    icon: <Palette className="w-8 h-8" />,
  },
   {
    id: 'grammar',
    title: 'English Grammar',
    description: 'Practice your grammar with fun exercises.',
    href: '/grammar',
    icon: <BookMarked className="w-8 h-8" />,
  },
  {
    id: 'comprehension',
    title: 'Comprehension',
    description: 'Read stories and answer questions.',
    href: '/comprehension',
    icon: <BookCopy className="w-8 h-8" />,
  },
  {
    id: 'spelling',
    title: 'Spelling & Knowledge',
    description: 'Test your knowledge and spelling skills.',
    href: '/spelling',
    icon: <SpellCheck className="w-8 h-8" />,
  },
  {
    id: 'number-spelling',
    title: 'Number Spelling',
    description: 'Learn how to spell numbers correctly.',
    href: '/number-spelling',
    icon: <SpellCheck className="w-8 h-8" />,
  },
  {
    id: 'letter-writing',
    title: 'Letter Writing',
    description: 'Practice writing letters with AI feedback.',
    href: '/letter-writing',
    icon: <Mail className="w-8 h-8" />,
  },
  {
    id: 'story-writing',
    title: 'Story Writing',
    description: 'Write your own story with AI feedback.',
    href: '/story-writing',
    icon: <PenSquare className="w-8 h-8" />,
  },
  {
    id: 'final-test',
    title: 'Final Test',
    description: 'A comprehensive test of all subjects.',
    href: '/test',
    icon: <ClipboardList className="w-8 h-8" />,
  },
  {
    id: 'number-coloring',
    title: 'Number Coloring',
    description: 'Learn numbers by coloring them in.',
    href: '/number-coloring/1',
    icon: <Hash className="w-8 h-8" />,
  },
  {
    id: 'alphabet-coloring',
    title: 'Alphabet Fun',
    description: 'Master the ABCs in a playful way.',
    href: '/alphabet/a',
    icon: <CaseSensitive className="w-8 h-8" />,
  },
];

export default function Home() {
  const [searchQuery, setSearchQuery] = useState('');
  const [completedActivities, setCompletedActivities] = useState<Set<string>>(new Set());

  const updateCompletedActivities = () => {
    if (typeof window === 'undefined') return;
    const completed = localStorage.getItem('completedActivities');
    if (completed) {
      setCompletedActivities(new Set(JSON.parse(completed)));
    }
  }

  useEffect(() => {
    updateCompletedActivities();
    window.addEventListener('storage', updateCompletedActivities);
    return () => {
      window.removeEventListener('storage', updateCompletedActivities);
    }
  }, []);

  const filteredActivities = useMemo(() => {
    if (!searchQuery) {
      return activities;
    }
    return activities.filter(activity => 
      activity.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      activity.description.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery]);

  return (
    <main className="flex flex-col items-center p-4 sm:p-6 md:p-8 min-h-screen bg-background text-foreground">
      <div className="w-full max-w-7xl mx-auto">
        <header className="relative text-center py-8 sm:py-12 md:py-16">
          <div className="absolute top-4 right-4 sm:top-6 sm:right-6">
            <UserProfile />
          </div>
          <div className="inline-block p-4 bg-primary/10 rounded-full mb-4 sm:mb-6">
            <div className="inline-flex p-4 sm:p-5 bg-primary/20 rounded-full text-primary">
                <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-graduation-cap h-10 w-10 sm:h-12 sm:w-12 md:h-16 md:w-16"><path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.084a1 1 0 0 0 0 1.838l8.57 3.908a2 2 0 0 0 1.66 0z"/><path d="M22 10v6"/><path d="M6 12.5V16a6 6 0 0 0 12 0v-3.5"/></svg>
            </div>
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold text-primary tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">
            Learning Universe
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-muted-foreground mt-4 max-w-3xl mx-auto">
            An engaging platform for kids to explore math, colors, and the alphabet in a fun, interactive way.
          </p>
          <div className="relative max-w-2xl mx-auto mt-8">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <Input 
              type="text"
              placeholder="Search for a game..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full h-14 pl-12 pr-4 rounded-full text-lg shadow-lg"
            />
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredActivities.length > 0 ? (
            filteredActivities.map((activity) => (
             <Link
              href={activity.href}
              key={activity.title}
              className="group block"
            >
              <Card className="h-full bg-card border-2 border-border/20 transition-all duration-300 hover:border-primary/50 hover:shadow-2xl hover:shadow-primary/10 hover:-translate-y-2 flex flex-col">
                <div className="flex-shrink-0 p-6 lg:p-8 flex items-center justify-between bg-primary/5 rounded-t-lg">
                  <div className="p-4 rounded-full bg-primary/10 text-primary">
                    {activity.icon}
                  </div>
                  {completedActivities.has(activity.id) && (
                     <CheckCircle2 className="w-8 h-8 text-green-500" />
                  )}
                </div>
                <div className="flex flex-col flex-grow">
                  <CardHeader className="space-y-0 pb-2">
                    <CardTitle className="text-2xl font-bold">{activity.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="flex-grow">
                    <CardDescription className="text-base text-muted-foreground mb-4">
                      {activity.description}
                    </CardDescription>
                  </CardContent>
                  <CardContent>
                    <Button variant="ghost" className="w-full justify-start p-0 h-auto text-base text-primary group-hover:underline font-semibold">
                      Start Learning
                      <ArrowRight className="w-5 h-5 ml-2 transition-transform group-hover:translate-x-1" />
                    </Button>
                  </CardContent>
                </div>
              </Card>
            </Link>
            ))
          ) : (
            <p className="text-center text-muted-foreground md:col-span-2 lg:col-span-3">No games found for your search.</p>
          )}
        </div>
      </div>
    </main>
  );
}
