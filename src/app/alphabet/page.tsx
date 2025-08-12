'use client';

import { ColoringCanvas } from '@/components/coloring-canvas';
import { useState } from 'react';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';

export default function AlphabetPage() {
  const [isLowercase, setIsLowercase] = useState(false);
  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

  const letters = alphabet.split('').map((letter) => {
    const letterToShow = isLowercase ? letter.toLowerCase() : letter;
    return {
      id: `letter-${letter}`,
      component: (
        <span className="text-7xl font-bold">{letterToShow}</span>
      ),
    };
  });

  return (
    <ColoringCanvas
      title="Alphabet Coloring"
      items={letters}
      itemType="number"
    >
        <div className="flex items-center space-x-4 p-3 bg-white/30 rounded-full">
          <Label htmlFor="case-switch" className="text-2xl text-white font-bold">
            Aa
          </Label>
          <Switch
            id="case-switch"
            checked={isLowercase}
            onCheckedChange={setIsLowercase}
            className="data-[state=checked]:bg-primary"
          />
        </div>
    </ColoringCanvas>
  );
}
