
'use client';

import React, { useCallback } from 'react';
import { useRouter, useParams } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { ColoringPage } from '@/components/coloring-page';
import { HouseSvg } from '@/components/shapes/house';

const shapeSvgs: { [key: string]: string } = {
  circle: `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><g transform="scale(1.2)" transform-origin="center"><circle cx="12" cy="12" r="10" data-fillable="true" fill="transparent" stroke="black" stroke-width="1"/></g></svg>`,
  square: `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><g transform="scale(1.2)" transform-origin="center"><rect width="18" height="18" x="3" y="3" rx="2" ry="2" data-fillable="true" fill="transparent" stroke="black" stroke-width="1"/></g></svg>`,
  star: `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><g transform="scale(1.2)" transform-origin="center"><path d="m12 2 3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" data-fillable="true" fill="transparent" stroke="black" stroke-width="1"/></g></svg>`,
  heart: `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><g transform="scale(1.2)" transform-origin="center"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" data-fillable="true" fill="transparent" stroke="black" stroke-width="1"/></g></svg>`,
  triangle: `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><g transform="scale(1.2)" transform-origin="center"><path d="m21.73 18-8-14a2 2 0 0 0-3.46 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3z" data-fillable="true" fill="transparent" stroke="black" stroke-width="1"/></g></svg>`,
  diamond: `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><g transform="scale(1.2)" transform-origin="center"><path d="M2.7 10.3a2.41 2.41 0 0 0 0 3.4l7.6 7.6a2.41 2.41 0 0 0 3.4 0l7.6-7.6a2.41 2.41 0 0 0 0-3.4l-7.6-7.6a2.41 2.41 0 0 0-3.4 0Z" data-fillable="true" fill="transparent" stroke="black" stroke-width="1"/></g></svg>`,
  club: `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><g transform="scale(1.2)" transform-origin="center"><path d="M17.6 13.5a4.5 4.5 0 1 0-9.2 0h-1.6a4.5 4.5 0 1 0-1.2 8.3l1.1-.3a4.5 4.5 0 1 0 9.6 0l1.1.3a4.5 4.5 0 1 0-1.2-8.3h-1.6Z M12 13.5V6a2 2 0 0 1 2-2h0a2 2 0 0 1 2 2v1.5" data-fillable="true" fill="transparent" stroke="black" stroke-width="1" /></g></svg>`,
  spade: `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><g transform="scale(1.2)" transform-origin="center"><path d="M12 22a5.5 5.5 0 0 0 4-1.8 5 5 0 0 0 1.4-5.2A5.5 5.5 0 0 0 12 8a5.5 5.5 0 0 0-5.4 7c.4 2.4 2.2 4.4 4.1 5.2a5.5 5.5 0 0 0 1.3.2z M12 8V2l-3 4m3-4 3 4" data-fillable="true" fill="transparent" stroke="black" stroke-width="1" /></g></svg>`,
  rocket: `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><g transform="scale(1.2)" transform-origin="center"><path d="M12 2C7.58 2 4 5.58 4 10c0 2.21.89 4.21 2.34 5.66L12 22l5.66-6.34C19.11 14.21 20 12.21 20 10c0-4.42-3.58-8-8-8zm-2 13a2 2 0 1 1 0-4 2 2 0 0 1 0 4zm4 0a2 2 0 1 1 0-4 2 2 0 0 1 0 4zm2-5h-4V8h4v2z" data-fillable="true" fill="transparent" stroke="black" stroke-width="1"/></g></svg>`,
  house: HouseSvg,
};

const shapeOrder = Object.keys(shapeSvgs);

export default function ShapeColoringPage() {
  const router = useRouter();
  const params = useParams();
  const shape = params.shape as string;

  const currentIndex = shapeOrder.indexOf(shape);
  const svgContent = shapeSvgs[shape];

  const handleNext = useCallback(() => {
    if (currentIndex < shapeOrder.length - 1) {
      const nextShape = shapeOrder[currentIndex + 1];
      router.push(`/coloring/${nextShape}`);
    } else {
      router.push('/coloring');
    }
  }, [currentIndex, router]);
  
  const handlePrevious = useCallback(() => {
    if (currentIndex > 0) {
      const prevShape = shapeOrder[currentIndex - 1];
      router.push(`/coloring/${prevShape}`);
    } else {
      router.push('/coloring');
    }
  }, [currentIndex, router]);

  return (
    <div className="flex flex-col items-center min-h-screen p-4 sm:p-6 md:p-8 w-full">
       <header className="w-full grid grid-cols-[auto_1fr_auto] items-center gap-4 mb-4 sm:mb-8">
        <Button onClick={handlePrevious} variant="outline" size="icon" className="h-10 w-10 sm:h-12 sm:w-12 rounded-full">
            <ArrowLeft className="w-5 h-5 sm:w-6 sm:h-6" />
        </Button>
        <h1 className="text-2xl sm:text-4xl md:text-5xl font-bold text-foreground text-center flex-1 capitalize truncate">
          Color the {shape}
        </h1>
        <div className="flex justify-end">
            {currentIndex < shapeOrder.length - 1 ? (
                <Button onClick={handleNext} variant="outline" size="icon" className="h-10 w-10 sm:h-12 sm:w-12 rounded-full">
                  <ArrowRight className="w-5 h-5 sm:w-6 sm:h-6" />
                </Button>
            ) : (
                <Link href="/coloring" passHref>
                    <Button variant="outline" className="h-10 sm:h-12 rounded-full text-sm sm:text-base px-3 sm:px-4">
                        Finish
                    </Button>
                </Link>
            )}
        </div>
      </header>

      <main className="w-full flex-grow flex flex-col items-center justify-center">
        <div className="w-full max-w-lg">
          <ColoringPage svgContent={svgContent} onFinish={handleNext} activityId="shape-coloring"/>
        </div>
      </main>

    </div>
  );
}
