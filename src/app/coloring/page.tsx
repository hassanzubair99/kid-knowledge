'use client';

import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Circle, Square, Star, Heart, Triangle, Diamond, Club, Spade, Rocket, Home } from 'lucide-react';

const shapes = [
  { name: 'circle', icon: <Circle className="w-12 h-12 sm:w-16 sm:h-16" /> },
  { name: 'square', icon: <Square className="w-12 h-12 sm:w-16 sm:h-16" /> },
  { name: 'star', icon: <Star className="w-12 h-12 sm:w-16 sm:h-16" /> },
  { name: 'heart', icon: <Heart className="w-12 h-12 sm:w-16 sm:h-16" /> },
  { name: 'triangle', icon: <Triangle className="w-12 h-12 sm:w-16 sm:h-16" /> },
  { name: 'diamond', icon: <Diamond className="w-12 h-12 sm:w-16 sm:h-16" /> },
  { name: 'club', icon: <Club className="w-12 h-12 sm:w-16 sm:h-16" /> },
  { name: 'spade', icon: <Spade className="w-12 h-12 sm:w-16 sm:h-16" /> },
  { name: 'rocket', icon: <Rocket className="w-12 h-12 sm:w-16 sm:h-16" /> },
  { name: 'house', icon: <Home className="w-12 h-12 sm:w-16 sm:h-16" /> },
];

export default function ShapeSelectionPage() {
  return (
    <div className="flex flex-col items-center min-h-screen p-4 sm:p-6 md:p-8 w-full">
      <header className="w-full max-w-6xl grid grid-cols-[auto_1fr_auto] items-center gap-4 mb-8">
        <Link href="/" passHref>
          <Button variant="outline" size="icon" className="h-10 w-10 sm:h-12 sm:w-12 rounded-full">
            <ArrowLeft className="w-5 h-5 sm:w-6 sm:h-6" />
          </Button>
        </Link>
        <h1 className="text-2xl sm:text-4xl md:text-5xl font-bold text-foreground text-center truncate">
          Choose a Shape to Color
        </h1>
        <div className="w-10 sm:w-12" />
      </header>
      <main className="w-full max-w-4xl">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-6">
          {shapes.map((shape) => (
            <Link href={`/coloring/${shape.name}`} key={shape.name} className="group">
              <Card className="h-full bg-card border-2 border-border/20 transition-all duration-300 hover:border-primary/50 hover:shadow-2xl hover:shadow-primary/10 hover:-translate-y-2 flex flex-col items-center justify-center aspect-square">
                <CardContent className="p-2 sm:p-4 flex flex-col items-center justify-center text-center gap-2 sm:gap-4">
                  <div className="text-primary group-hover:scale-110 transition-transform">
                    {shape.icon}
                  </div>
                  <span className="font-semibold capitalize text-base sm:text-lg text-foreground">{shape.name}</span>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}
