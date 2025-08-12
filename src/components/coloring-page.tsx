'use client';

import React, { useState, useRef, useEffect } from 'react';
import { ColorPalette } from './color-palette';
import { Button } from './ui/button';
import { Eraser, Trash2 } from 'lucide-react';

interface ColoringPageProps {
  svgContent: string;
}

export function ColoringPage({ svgContent }: ColoringPageProps) {
  const [selectedColor, setSelectedColor] = useState('#8B5CF6');
  const svgContainerRef = useRef<HTMLDivElement>(null);

  const handleColorClick = (event: React.MouseEvent<HTMLDivElement>) => {
    const target = event.target as SVGElement;
    if (target.dataset.fillable === 'true') {
      target.setAttribute('fill', selectedColor);
    }
  };
  
  const clearColors = () => {
    if (svgContainerRef.current) {
        const paths = svgContainerRef.current.querySelectorAll('[data-fillable="true"]');
        paths.forEach(path => {
            (path as SVGElement).setAttribute('fill', 'transparent');
        });
    }
  }

  const setEraser = () => {
    setSelectedColor('transparent');
  };

  const processedSvgContent = svgContent;

  return (
    <div className="flex flex-col items-center gap-8 w-full">
        <div
            ref={svgContainerRef}
            onClick={handleColorClick}
            className="w-full max-w-2xl aspect-square border-4 border-primary rounded-lg shadow-2xl p-4 bg-white cursor-pointer"
            dangerouslySetInnerHTML={{ __html: processedSvgContent }}
        />
        <div className="w-full max-w-xl flex flex-col gap-4">
            <ColorPalette selectedColor={selectedColor} onColorSelect={setSelectedColor} />
            <div className="flex justify-center gap-4">
                <Button variant="outline" onClick={setEraser}>
                    <Eraser className="mr-2" />
                    Eraser
                </Button>
                <Button variant="destructive" onClick={clearColors}>
                    <Trash2 className="mr-2" />
                    Clear All
                </Button>
            </div>
      </div>
    </div>
  );
}
