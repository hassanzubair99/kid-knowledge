'use client';

import { useRouter, useParams } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { ColoringPage } from '@/components/coloring-page';
import { alphabetSvgs } from '@/components/alphabet-svgs';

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
      router.push('/');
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

  const letterSvg = `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg"><g transform="scale(1.2)"><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-size="180" font-family="sans-serif" stroke="black" stroke-width="2" fill="transparent" data-fillable="true">${isLowercase ? letter.toLowerCase() : letter}</text></g></svg>`;
  const objectSvg = alphabetSvgs[letter as keyof typeof alphabetSvgs] || '';
  const objectSvgWithWrapper = `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg"><g transform="scale(1.2)">${objectSvg}</g></svg>`;

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4 sm:p-6 md:p-8 w-full">
      <header className="w-full flex items-center justify-between mb-8">
        <Button onClick={handlePrevious} variant="outline" size="icon" className="h-12 w-12 rounded-full">
          <ArrowLeft className="w-6 h-6" />
        </Button>
        <h1 className="text-4xl md:text-5xl font-bold text-foreground text-center flex-1">
          Color The Letter: {letter}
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

      <main className="w-full flex-grow grid grid-cols-1 md:grid-cols-2 gap-12 items-center justify-center max-w-6xl">
        <div className="w-full flex items-center justify-center">
            <ColoringPage svgContent={letterSvg} />
        </div>
        <div className="w-full flex items-center justify-center">
            <ColoringPage svgContent={objectSvgWithWrapper} />
        </div>
      </main>
    </div>
  );
}
