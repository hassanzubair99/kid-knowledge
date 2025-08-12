'use client';

import React, { useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowLeft, ArrowRight, Circle, Square, Star, Heart, Triangle, Diamond, Club, Spade, Rocket, Home } from 'lucide-react';
import { ColorPalette } from '@/components/color-palette';
import { cn } from '@/lib/utils';
import { Confetti } from '@/components/confetti';

const shapeComponents: { [key: string]: React.ReactNode } = {
  circle: <Circle size={160} strokeWidth={2} />,
  square: <Square size={160} strokeWidth={2} />,
  star: <Star size={160} strokeWidth={2} />,
  heart: <Heart size={160} strokeWidth={2} />,
  triangle: <Triangle size={160} strokeWidth={2} />,
  diamond: <Diamond size={160} strokeWidth={2} />,
  club: <Club size={160} strokeWidth={2} />,
  spade: <Spade size={160} strokeWidth={2} />,
  rocket: <Rocket size={160} strokeWidth={2} />,
  house: <Home size={160} strokeWidth={2} />,
};

const shapeOrder = Object.keys(shapeComponents);

export default function ShapeColoringPage() {
  const router = useRouter();
  const params = useParams();
  const shape = params.shape as string;
  const [selectedColor, setSelectedColor] = useState('#8B5CF6');
  const [isColored, setIsColored] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);

  const currentIndex = shapeOrder.indexOf(shape);
  const ShapeComponent = shapeComponents[shape];

  const handleColor = () => {
    if (!isColored) {
        setIsColored(true);
        setShowConfetti(true);
        setTimeout(() => {
            setShowConfetti(false);
            if (currentIndex < shapeOrder.length - 1) {
              const nextShape = shapeOrder[currentIndex + 1];
              router.push(`/coloring/${nextShape}`);
            } else {
              router.push('/coloring');
            }
        }, 2000);
    }
  };

  const handleNext = () => {
    if (currentIndex < shapeOrder.length - 1) {
      const nextShape = shapeOrder[currentIndex + 1];
      router.push(`/coloring/${nextShape}`);
    } else {
      router.push('/coloring');
    }
  };
  
  const handlePrevious = () => {
    if (currentIndex > 0) {
      const prevShape = shapeOrder[currentIndex - 1];
      router.push(`/coloring/${prevShape}`);
    } else {
      router.push('/coloring');
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4 sm:p-6 md:p-8 w-full">
       <header className="w-full max-w-6xl flex items-center justify-between mb-8">
        <Button onClick={handlePrevious} variant="outline" size="icon" className="h-12 w-12 rounded-full">
            <ArrowLeft className="w-6 h-6" />
        </Button>
        <h1 className="text-4xl md:text-5xl font-bold text-foreground text-center flex-1 capitalize">
          Color The {shape}
        </h1>
        <div className="w-auto flex justify-end">
          {currentIndex < shapeOrder.length - 1 && (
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
            "flex items-center justify-center rounded-lg aspect-square border-2 border-border shadow-2xl transform transition-all hover:scale-105 cursor-pointer w-64 h-64 md:w-80 md:h-80"
        )}
        style={{ backgroundColor: 'hsl(var(--card))' }}
      >
        <div style={{ color: 'hsl(var(--foreground))' }} className="[&_svg]:stroke-current">
          {React.isValidElement(ShapeComponent) ? React.cloneElement(ShapeComponent as React.ReactElement<any>, {
            fill: isColored ? selectedColor : 'transparent',
          }) : null}
        </div>
      </main>

      <div className="w-full max-w-xl mt-8">
        <ColorPalette selectedColor={selectedColor} onColorSelect={setSelectedColor} />
      </div>

    </div>
  );
}
