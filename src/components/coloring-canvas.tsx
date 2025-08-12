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
  const [selectedColor, setSelectedColor] = useState('#FF4500');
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
          <Button variant="ghost" size="icon" className="h-14 w-14 bg-white/30 hover:bg-white/50 rounded-full">
            <ArrowLeft className="w-8 h-8 text-white" />
          </Button>
        </Link>
        <h1 className="text-5xl md:text-7xl font-bold text-white drop-shadow-[0_4px_4px_rgba(0,0,0,0.25)] text-center flex-1">
          {title}
        </h1>
        <div className="w-auto flex justify-end">{children || <div className="w-14" />}</div>
      </header>

      <div className="w-full max-w-5xl mb-8">
        <ColorPalette selectedColor={selectedColor} onColorSelect={setSelectedColor} />
      </div>

      <main className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6 w-full max-w-6xl">
        {items.map((item) => {
          const isFilled = fills[item.id];
          let itemStyle: React.CSSProperties = {};
          if (itemType === 'shape') {
            itemStyle = { color: fills[item.id] || 'white' };
          } else if (itemType === 'number') {
            itemStyle = { backgroundColor: fills[item.id] || 'white' };
          }
          
          return (
            <div
              key={item.id}
              onClick={() => handleItemClick(item.id)}
              className={cn(
                "flex items-center justify-center rounded-2xl aspect-square border-4 border-white shadow-lg transform transition-transform hover:scale-110 hover:-rotate-3 cursor-pointer overflow-hidden",
                 itemType === 'shape' ? 'bg-white' : '',
                 isFilled && itemType === 'number' ? 'text-white' : 'text-primary'
              )}
              style={itemStyle}
            >
              {item.component}
            </div>
          );
        })}
      </main>
    </div>
  );
}
