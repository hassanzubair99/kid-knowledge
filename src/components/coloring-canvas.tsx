'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import { ColorPalette } from './color-palette';
import { cn } from '@/lib/utils';

type ColoringItem = {
  id: string;
  component: React.ReactNode;
};

type ColoringCanvasProps = {
  title: string;
  items: ColoringItem[];
  itemType: 'shape' | 'number';
  children?: React.ReactNode;
};

export function ColoringCanvas({ title, items, itemType, children }: ColoringCanvasProps) {
  const [selectedColor, setSelectedColor] = useState('#8B5CF6'); // Default to a violet color from the new palette
  const [fills, setFills] = useState<Record<string, string>>({});

  const handleItemClick = (id: string) => {
    setFills((prevFills) => ({
      ...prevFills,
      [id]: selectedColor,
    }));
  };

  return (
    <div className="flex flex-col items-center min-h-screen p-4 sm:p-6 md:p-8 w-full">
      <header className="w-full max-w-6xl flex items-center justify-between mb-8">
        <Link href="/" passHref>
          <Button variant="outline" size="icon" className="h-12 w-12 rounded-full">
            <ArrowLeft className="w-6 h-6" />
          </Button>
        </Link>
        <h1 className="text-4xl md:text-5xl font-bold text-foreground text-center flex-1">
          {title}
        </h1>
        <div className="w-auto flex justify-end">{children || <div className="w-12" />}</div>
      </header>

      <div className="w-full max-w-5xl mb-8">
        <ColorPalette selectedColor={selectedColor} onColorSelect={setSelectedColor} />
      </div>

      <main className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6 w-full max-w-6xl">
        {items.map((item) => {
          const isFilled = !!fills[item.id];
          const backgroundColor = fills[item.id] || 'hsl(var(--card))';
          let itemStyle: React.CSSProperties = {};
          
          if (itemType === 'shape') {
            itemStyle = { color: fills[item.id] || 'hsl(var(--foreground))', backgroundColor: 'hsl(var(--card))' };
          } else if (itemType === 'number') {
            itemStyle = { backgroundColor };
          }
          
          return (
            <div
              key={item.id}
              onClick={() => handleItemClick(item.id)}
              className={cn(
                "flex items-center justify-center rounded-lg aspect-square border-2 border-border shadow-lg transform transition-all hover:scale-105 hover:-rotate-2 cursor-pointer overflow-hidden",
                itemType === 'number' && 'text-2xl md:text-4xl font-bold',
                isFilled && itemType === 'number' ? 'text-primary-foreground' : 'text-primary'
              )}
              style={itemStyle}
            >
               <div
                style={itemType === 'shape' ? {color: fills[item.id] || 'hsl(var(--foreground))' } : {}}
              >
                {item.component}
              </div>
            </div>
          );
        })}
      </main>
    </div>
  );
}
