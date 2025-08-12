'use client';

import { cn } from '@/lib/utils';

const colors = [
  '#FF4500', // Hot Orange
  '#C0FF3E', // Electric Lime
  '#1E90FF', // Dodger Blue
  '#FFD700', // Gold
  '#9400D3', // Dark Violet
  '#FF69B4', // Hot Pink
  '#32CD32', // Lime Green
  '#FFFFFF', // White
  '#000000', // Black
];

type ColorPaletteProps = {
  selectedColor: string;
  onColorSelect: (color: string) => void;
};

export function ColorPalette({ selectedColor, onColorSelect }: ColorPaletteProps) {
  return (
    <div className="flex flex-wrap justify-center gap-4 p-4 bg-white/50 rounded-full shadow-lg border-2 border-white">
      {colors.map((color) => (
        <button
          key={color}
          onClick={() => onColorSelect(color)}
          className={cn(
            'w-12 h-12 md:w-16 md:h-16 rounded-full cursor-pointer transition-transform transform hover:scale-110 border-4',
            selectedColor === color ? 'border-primary' : 'border-transparent'
          )}
          style={{ backgroundColor: color }}
          aria-label={`Select color ${color}`}
        />
      ))}
    </div>
  );
}
