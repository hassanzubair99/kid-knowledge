'use client';

import { useState } from 'react';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function AlphabetPage() {
  const [isLowercase, setIsLowercase] = useState(false);
  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

  return (
    <div className="flex flex-col items-center min-h-screen p-4 sm:p-6 md:p-8">
      <div className="w-full max-w-6xl flex items-center justify-between mb-8">
        <Link href="/" passHref>
          <Button variant="ghost" size="icon" className="h-14 w-14 bg-white/30 hover:bg-white/50 rounded-full">
            <ArrowLeft className="w-8 h-8 text-white" />
          </Button>
        </Link>
        <h1 className="text-5xl md:text-7xl font-bold text-white drop-shadow-[0_4px_4px_rgba(0,0,0,0.25)] text-center">
          Alphabet Fun
        </h1>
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
      </div>
      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-7 gap-4 md:gap-6 w-full max-w-6xl">
        {alphabet.split('').map((letter) => (
          <div
            key={letter}
            className="flex items-center justify-center bg-white rounded-2xl aspect-square border-4 border-white shadow-lg transform transition-transform hover:scale-110 hover:-rotate-3 cursor-pointer"
          >
            <span className="text-5xl md:text-7xl font-bold text-primary">
              {isLowercase ? letter.toLowerCase() : letter}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
