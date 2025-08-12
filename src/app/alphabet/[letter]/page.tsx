'use client';

import { useRouter, useParams } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { DrawingCanvas } from '@/components/drawing-canvas';

export default function LetterColoringPage() {
  const router = useRouter();
  const params = useParams();
  const letter = (params.letter as string).toUpperCase();

  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const currentIndex = alphabet.indexOf(letter);

  const handleNext = () => {
    if (currentIndex < alphabet.length - 1) {
      const nextLetter = alphabet[currentIndex + 1];
      router.push(`/alphabet/${nextLetter.toLowerCase()}`);
    } else {
      router.push('/'); // Go home if it's the last letter
    }
  };

  const handlePrevious = () => {
    if (currentIndex > 0) {
      const prevLetter = alphabet[currentIndex - 1];
      router.push(`/alphabet/${prevLetter.toLowerCase()}`);
    } else {
      router.push('/');
    }
  };

  const isLowercase = letter.toLowerCase() === params.letter;

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4 sm:p-6 md:p-8 w-full">
       <header className="w-full max-w-6xl flex items-center justify-between mb-8">
        <Button onClick={handlePrevious} variant="outline" size="icon" className="h-12 w-12 rounded-full">
            <ArrowLeft className="w-6 h-6" />
        </Button>
        <h1 className="text-4xl md:text-5xl font-bold text-foreground text-center flex-1">
          Draw The Letter: {letter}
        </h1>
        <div className="w-auto flex justify-end">
          {currentIndex < alphabet.length - 1 ? (
            <Button onClick={handleNext} size="icon" className="h-12 w-12 rounded-full">
              <ArrowRight className="w-6 h-6" />
            </Button>
          ) : (
             <Link href="/" passHref>
                <Button variant="outline" className="h-12 rounded-full">
                    Finish
                </Button>
            </Link>
          )}
        </div>
      </header>

      <main className="w-full flex-grow flex items-center justify-center">
        <DrawingCanvas>
            <span className='opacity-50'>{isLowercase ? letter.toLowerCase() : letter}</span>
        </DrawingCanvas>
      </main>

    </div>
  );
}
