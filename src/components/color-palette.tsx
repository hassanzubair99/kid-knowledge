'use client';

import { cn } from '@/lib/utils';

const colors = [
  '#8B5CF6', // Vibrant Violet
  '#06B6D4', // Bright Cyan
  '#EC4899', // Vivid Pink
  '#F59E0B', // Sunny Amber
  '#10B981', // Emerald Green
  '#EF4444', // Strong Red
  '#F9FAFB', // Light Gray (for erasing)
  '#111827', // Almost Black
];

type ColorPaletteProps = {
  selectedColor: string;
  onColorSelect: (color: string) => void;
};

export function ColorPalette({ selectedColor, onColorSelect }: ColorPaletteProps) {
  return (
    <div className="flex flex-wrap justify-center items-center gap-3 md:gap-4 p-4 bg-card rounded-xl shadow-lg border border-border">
      {colors.map((color) => (
        <button
          key={color}
          onClick={() => onColorSelect(color)}
          className={cn(
            'w-10 h-10 md:w-12 md:h-12 rounded-full cursor-pointer transition-transform transform hover:scale-110 ring-offset-background ring-offset-2 focus:outline-none focus:ring-2 focus:ring-primary',
            selectedColor === color ? 'ring-2 ring-primary' : 'ring-2 ring-transparent'
          )}
          style={{ backgroundColor: color }}
          aria-label={`Select color ${color}`}
        />
      ))}
    </div>
  );
}
