'use client';

import { useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { ColorPalette } from '@/components/color-palette';
import { cn } from '@/lib/utils';
import { Confetti } from '@/components/confetti';

const MAX_NUMBER = 30;

export default function NumberColoringPage() {
  const router = useRouter();
  const params = useParams();
  const number = parseInt(params.number as string, 10);
  const [selectedColor, setSelectedColor] = useState('#8B5CF6');
  const [isColored, setIsColored] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);

  const handleColor = () => {
    if (!isColored) {
      setIsColored(true);
      setShowConfetti(true);
      setTimeout(() => {
        handleNext();
      }, 2000); 
    }
  };

  const handleNext = () => {
    if (number < MAX_NUMBER) {
      router.push(`/number-coloring/${number + 1}`);
    } else {
      router.push('/'); 
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4 sm:p-6 md:p-8 w-full">
       <header className="w-full max-w-6xl flex items-center justify-between mb-8">
        <Link href="/" passHref>
          <Button variant="outline" size="icon" className="h-12 w-12 rounded-full">
            <ArrowLeft className="w-6 h-6" />
          </Button>
        </Link>
        <h1 className="text-4xl md:text-5xl font-bold text-foreground text-center flex-1">
          Color The Number: {number}
        </h1>
        <div className="w-auto flex justify-end">
          {number < MAX_NUMBER && (
            <Button onClick={handleNext} size="icon" className="h-12 w-12 rounded-full">
              <ArrowRight className="w-6 h-6" />
            </Button>
          )}
        </div>
      </header>

      {showConfetti && <Confetti />}

      <main 
        onClick={handleColor}
        className={cn(
            "flex items-center justify-center rounded-lg aspect-square border-2 border-border shadow-2xl transform transition-all hover:scale-105 cursor-pointer w-64 h-64 md:w-80 md:h-80",
            'text-8xl md:text-9xl font-extrabold',
            isColored ? 'text-primary-foreground' : 'text-primary'
        )}
        style={{ backgroundColor: isColored ? selectedColor : 'hsl(var(--card))' }}
      >
        <span>{number}</span>
      </main>

      <div className="w-full max-w-xl mt-8">
        <ColorPalette selectedColor={selectedColor} onColorSelect={setSelectedColor} />
      </div>

    </div>
  );
}
