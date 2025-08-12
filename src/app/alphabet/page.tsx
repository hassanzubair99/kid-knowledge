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
        <span>{letterToShow}</span>
      ),
    };
  });

  return (
    <ColoringCanvas
      title="Alphabet Coloring"
      items={letters}
      itemType="number"
    >
        <div className="flex items-center space-x-2 p-2 bg-card border rounded-full">
          <Label htmlFor="case-switch" className="text-lg font-medium px-2">
            Aa
          </Label>
          <Switch
            id="case-switch"
            checked={isLowercase}
            onCheckedChange={setIsLowercase}
          />
        </div>
    </ColoringCanvas>
  );
}
