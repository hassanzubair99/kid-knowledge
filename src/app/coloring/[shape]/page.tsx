'use client';

import React from 'react';
import { useRouter, useParams } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowLeft, ArrowRight, Circle, Square, Star, Heart, Triangle, Diamond, Club, Spade, Rocket, Home } from 'lucide-react';
import { DrawingCanvas } from '@/components/drawing-canvas';

const shapeComponents: { [key: string]: React.ReactNode } = {
  circle: <Circle size={250} strokeWidth={1} />,
  square: <Square size={250} strokeWidth={1} />,
  star: <Star size={250} strokeWidth={1} />,
  heart: <Heart size={250} strokeWidth={1} />,
  triangle: <Triangle size={250} strokeWidth={1} />,
  diamond: <Diamond size={250} strokeWidth={1} />,
  club: <Club size={250} strokeWidth={1} />,
  spade: <Spade size={250} strokeWidth={1} />,
  rocket: <Rocket size={250} strokeWidth={1} />,
  house: <Home size={250} strokeWidth={1} />,
};

const shapeOrder = Object.keys(shapeComponents);

export default function ShapeColoringPage() {
  const router = useRouter();
  const params = useParams();
  const shape = params.shape as string;

  const currentIndex = shapeOrder.indexOf(shape);
  const ShapeComponent = shapeComponents[shape];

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
          Draw The {shape}
        </h1>
        <div className="w-auto flex justify-end">
            {currentIndex < shapeOrder.length - 1 ? (
                <Button onClick={handleNext} size="icon" className="h-12 w-12 rounded-full">
                <ArrowRight className="w-6 h-6" />
                </Button>
            ) : (
                <Link href="/coloring" passHref>
                    <Button variant="outline" className="h-12 rounded-full">
                        Finish
                    </Button>
                </Link>
            )}
        </div>
      </header>

      <main className="w-full flex-grow flex items-center justify-center">
        <DrawingCanvas>
            <div className="text-gray-300 opacity-50">
                {ShapeComponent}
            </div>
        </DrawingCanvas>
      </main>

    </div>
  );
}
