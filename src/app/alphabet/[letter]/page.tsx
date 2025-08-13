
'use client';

import { useRouter, useParams } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { ColoringPage } from '@/components/coloring-page';
import { useCallback } from 'react';

export default function LetterColoringPage() {
  const router = useRouter();
  const params = useParams();
  const letter = (params.letter as string).toUpperCase();

  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const currentIndex = alphabet.indexOf(letter);

  const handleNext = useCallback(() => {
    const nextIndex = (currentIndex + 1) % alphabet.length;
    const nextLetter = alphabet[nextIndex];
    router.push(`/alphabet/${nextLetter.toLowerCase()}`);
  }, [currentIndex, router, alphabet]);
  
  const handlePrevious = useCallback(() => {
    const prevIndex = (currentIndex - 1 + alphabet.length) % alphabet.length;
    const prevLetter = alphabet[prevIndex];
    router.push(`/alphabet/${prevLetter.toLowerCase()}`);
  }, [currentIndex, router, alphabet]);
  
  const isLowercase = letter.toLowerCase() === params.letter;

  const letterSvg = `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg"><g transform="scale(1.2)"><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-size="180" font-family="sans-serif" stroke="black" stroke-width="2" fill="transparent" data-fillable="true">${isLowercase ? letter.toLowerCase() : letter}</text></g></svg>`;
  
  return (
    <main className="flex flex-col h-screen p-4 sm:p-6 md:p-8 w-full">
      <header className="w-full grid grid-cols-[auto_1fr_auto] items-center gap-4 mb-4 sm:mb-8 flex-shrink-0">
        <Button onClick={handlePrevious} variant="outline" size="icon" className="h-10 w-10 sm:h-12 sm:w-12 rounded-full">
          <ArrowLeft className="w-5 h-5 sm:w-6 sm:h-6" />
        </Button>
        <h1 className="text-2xl sm:text-4xl md:text-5xl font-bold text-foreground text-center flex-1 truncate">
          Color The Letter: {letter}
        </h1>
        <div className="flex justify-end">
          {currentIndex < alphabet.length - 1 ? (
            <Button onClick={handleNext} variant="outline" size="icon" className="h-10 w-10 sm:h-12 sm:w-12 rounded-full">
              <ArrowRight className="w-5 h-5 sm:w-6 sm:h-6" />
            </Button>
          ) : (
            <Link href="/" passHref>
              <Button variant="outline" className="h-10 sm:h-12 rounded-full text-sm sm:text-base px-3 sm:px-4">
                Finish
              </Button>
            </Link>
          )}
        </div>
      </header>

      <div className="flex-grow flex flex-col items-center justify-center">
        <div className="w-full max-w-lg">
            <ColoringPage svgContent={letterSvg} onFinish={handleNext} activityId="alphabet-coloring" />
        </div>
      </div>
    </main>
  );
}
