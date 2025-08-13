
'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import { LetterWritingGame } from '@/components/letter-writing-game';

export default function LetterWritingPage() {
  return (
    <div className="flex flex-col items-center min-h-screen p-4 sm:p-6 md:p-8 w-full">
      <header className="w-full max-w-4xl grid grid-cols-[auto_1fr_auto] items-center gap-4 mb-8">
        <Link href="/" passHref>
          <Button variant="outline" size="icon" className="h-10 w-10 sm:h-12 sm:w-12 rounded-full">
            <ArrowLeft className="w-5 h-5 sm:w-6 sm:h-6" />
          </Button>
        </Link>
        <h1 className="text-2xl sm:text-4xl md:text-5xl font-bold text-foreground text-center truncate">
          Letter Writing Practice
        </h1>
        <div className="w-10 sm:w-12" />
      </header>
      <main className="w-full max-w-3xl">
        <LetterWritingGame />
      </main>
    </div>
  );
}
