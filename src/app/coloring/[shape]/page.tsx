'use client';

import React from 'react';
import { useRouter, useParams } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowLeft, ArrowRight, Circle, Square, Star, Heart, Triangle, Diamond, Club, Spade, Rocket, Home } from 'lucide-react';
import { ColoringPage } from '@/components/coloring-page';
import { HouseSvg } from '@/components/shapes/house';

const shapeSvgs: { [key: string]: string } = {
  circle: `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" stroke-width="1"><circle cx="12" cy="12" r="10" data-fillable="true"/></svg>`,
  square: `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" stroke-width="1"><rect width="18" height="18" x="3" y="3" rx="2" ry="2" data-fillable="true"/></svg>`,
  star: `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" stroke-width="1"><path d="m12 2 3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" data-fillable="true"/></svg>`,
  heart: `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" stroke-width="1"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" data-fillable="true"/></svg>`,
  triangle: `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" stroke-width="1"><path d="m21.73 18-8-14a2 2 0 0 0-3.46 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3z" data-fillable="true"/></svg>`,
  diamond: `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" stroke-width="1"><path d="M2.7 10.3a2.41 2.41 0 0 0 0 3.4l7.6 7.6a2.41 2.41 0 0 0 3.4 0l7.6-7.6a2.41 2.41 0 0 0 0-3.4l-7.6-7.6a2.41 2.41 0 0 0-3.4 0Z" data-fillable="true"/></svg>`,
  club: `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" stroke-width="1"><path d="M17.6 13.5a4.5 4.5 0 1 0-9.2 0h-1.6a4.5 4.5 0 1 0-1.2 8.3l1.1-.3a4.5 4.5 0 1 0 9.6 0l1.1.3a4.5 4.5 0 1 0-1.2-8.3h-1.6Z" data-fillable="true"/><path d="M12 13.5V6a2 2 0 0 1 2-2h0a2 2 0 0 1 2 2v1.5" data-fillable="true"/></svg>`,
  spade: `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" stroke-width="1"><path d="M12 22a5.5 5.5 0 0 0 4-1.8 5 5 0 0 0 1.4-5.2A5.5 5.5 0 0 0 12 8a5.5 5.5 0 0 0-5.4 7c.4 2.4 2.2 4.4 4.1 5.2a5.5 5.5 0 0 0 1.3.2z" data-fillable="true"/><path d="M12 8V2l-3 4" data-fillable="true"/><path d="m15 6 3-4v5" data-fillable="true"/></svg>`,
  rocket: `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" stroke-width="1"><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.3.7-2.3s-1.47-.15-2.2-1.1c-.56-.75-1.3-1.1-1.3-1.1z" data-fillable="true"/><path d="m21.5 2.5c0 0-2.26 2-4 4-1.4 1.6-2.5 4.5-2.5 4.5s4.4-1.06 6-2.5c1.7-1.5 2-4.5 2-4.5z" data-fillable="true"/><path d="m11 2.5-1.5 2.5-2.5 1.5.5 3.5 3.5.5 1.5-2.5 2.5-1.5z" data-fillable="true"/><path d="M13 10.5c.5 1.5.5 3.5.5 3.5s2 .5 3.5.5" data-fillable="true"/><path d="M9.5 14.5c-1.5-1-3.5-1-3.5-1s-1 2-1 3.5" data-fillable="true"/></svg>`,
  house: HouseSvg,
};

const shapeOrder = Object.keys(shapeSvgs);

export default function ShapeColoringPage() {
  const router = useRouter();
  const params = useParams();
  const shape = params.shape as string;

  const currentIndex = shapeOrder.indexOf(shape);
  const svgContent = shapeSvgs[shape];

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
          Color the {shape}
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
        <ColoringPage svgContent={svgContent} />
      </main>

    </div>
  );
}
