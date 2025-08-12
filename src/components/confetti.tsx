'use client';

import { useEffect, useState } from 'react';

const CONFETTI_COLORS = ['#C0FF3E', '#FF4500', '#87CEEB', '#FFD700', '#9400D3'];
const CONFETTI_COUNT = 50;

export function Confetti() {
  const [pieces, setPieces] = useState<React.ReactNode[]>([]);

  useEffect(() => {
    const newPieces = Array.from({ length: CONFETTI_COUNT }).map((_, i) => {
      const color = CONFETTI_COLORS[i % CONFETTI_COLORS.length];
      const left = `${Math.random() * 100}vw`;
      const animationDuration = `${2 + Math.random() * 2}s`;
      const animationDelay = `${Math.random() * 2}s`;
      const size = `${8 + Math.random() * 12}px`;
      const transform = `rotate(${Math.random() * 360}deg)`;

      return (
        <div
          key={i}
          className="absolute top-0 animate-confetti-fall"
          style={{
            backgroundColor: color,
            left,
            animationDuration,
            animationDelay,
            width: size,
            height: size,
            transform,
            opacity: 0,
          }}
        />
      );
    });
    setPieces(newPieces);
  }, []);

  return (
    <div className="fixed inset-0 w-full h-full pointer-events-none overflow-hidden z-50">
      {pieces}
    </div>
  );
}
