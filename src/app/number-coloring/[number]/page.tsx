'use client';

import { useRouter, useParams } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { ColoringPage } from '@/components/coloring-page';

const MAX_NUMBER = 30;

export default function NumberColoringPage() {
  const router = useRouter();
  const params = useParams();
  const number = parseInt(params.number as string, 10);

  const handleNext = () => {
    if (number < MAX_NUMBER) {
      router.push(`/number-coloring/${number + 1}`);
    } else {
      router.push('/');
    }
  };

  const handlePrevious = () => {
    if (number > 1) {
      router.push(`/number-coloring/${number - 1}`);
    } else {
      router.push('/');
    }
  };

  const svgContent = `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg"><g transform="scale(1.2)"><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-size="160" font-family="sans-serif" stroke="black" stroke-width="2" fill="transparent" data-fillable="true">${number}</text></g></svg>`;

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4 sm:p-6 md:p-8 w-full">
       <header className="w-full flex items-center justify-between mb-8">
        <Button onClick={handlePrevious} variant="outline" size="icon" className="h-12 w-12 rounded-full">
            <ArrowLeft className="w-6 h-6" />
        </Button>
        <h1 className="text-4xl md:text-5xl font-bold text-foreground text-center flex-1">
          Color The Number: {number}
        </h1>
        <div className="w-auto flex justify-end">
          {number < MAX_NUMBER ? (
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

      <main className="w-full flex-grow flex items-center justify-center max-w-2xl">
        <div className="w-full mx-auto">
          <ColoringPage svgContent={svgContent} />
        </div>
      </main>

    </div>
  );
}
