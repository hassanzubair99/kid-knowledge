
'use client';

import React, { useState, useRef, useEffect, useCallback, useMemo } from 'react';
import { ColorPalette } from './color-palette';
import { Button } from './ui/button';
import { Eraser, Trash2, Check } from 'lucide-react';
import { Confetti } from './confetti';
import { markActivityAsCompleted } from '@/lib/activity-tracker';

interface ColoringPageProps {
  svgContent: string;
  onFinish?: () => void;
  activityId: string;
}

const getProcessedSvg = (svgString: string, currentFills: Record<string, string>) => {
    if (typeof window === 'undefined') {
      return ''; // Don't run on server
    }
    const parser = new DOMParser();
    const svgDoc = parser.parseFromString(svgString, "image/svg+xml");
    const elements = svgDoc.querySelectorAll('[data-fillable="true"]');
    elements.forEach((el, index) => {
      const element = el as SVGElement;
      const id = `fillable-${index}`;
      element.setAttribute('id', id);
      const fillColor = currentFills[id] || 'transparent';
      element.setAttribute('fill', fillColor);
      
      if (!element.getAttribute('stroke')) {
        element.setAttribute('stroke', 'black');
      }
      if (!element.getAttribute('stroke-width')) {
        element.setAttribute('stroke-width', '1');
      }
    });
    return new XMLSerializer().serializeToString(svgDoc.documentElement);
};


function ColoringPageComponent({ svgContent, onFinish, activityId }: ColoringPageProps) {
  const [selectedColor, setSelectedColor] = useState('#8B5CF6');
  const [fills, setFills] = useState<Record<string, string>>({});
  const [showConfetti, setShowConfetti] = useState(false);

  useEffect(() => {
    setFills({});
  }, [svgContent]);

  const processedSvgContent = useMemo(() => {
    return getProcessedSvg(svgContent, fills);
  }, [svgContent, fills]);

  const handleColorClick = useCallback((event: React.MouseEvent<HTMLDivElement>) => {
    let target = event.target as SVGElement;
    
    const fillableParent = target.closest<SVGElement>('[data-fillable="true"]');
    if (fillableParent) {
      target = fillableParent;
    }
    
    if (target.dataset.fillable === 'true' && target.id) {
        setFills(prevFills => ({
            ...prevFills,
            [target.id]: selectedColor === prevFills[target.id] ? 'transparent' : selectedColor
        }));
    }
  }, [selectedColor]);
  
  const clearColors = useCallback(() => {
    setFills({});
  }, []);

  const setEraser = useCallback(() => {
    setSelectedColor('transparent');
  }, []);

  const handleFinish = () => {
    markActivityAsCompleted(activityId);
    setShowConfetti(true);
    if (onFinish) {
      setTimeout(onFinish, 2000); // wait for confetti
    }
  }

  return (
    <div className="flex flex-col items-center gap-8 w-full relative">
        {showConfetti && <Confetti />}
        <div
            onClick={handleColorClick}
            className="w-full aspect-square border-4 border-primary rounded-lg shadow-2xl p-4 bg-white cursor-pointer"
            dangerouslySetInnerHTML={{ __html: processedSvgContent }}
        />
        <div className="w-full max-w-xl flex flex-col gap-4">
            <ColorPalette selectedColor={selectedColor} onColorSelect={setSelectedColor} />
            <div className="flex justify-center items-center gap-4">
                <Button variant="outline" onClick={setEraser} className="h-12 text-base">
                    <Eraser className="mr-2" />
                    Eraser
                </Button>
                <Button variant="destructive" onClick={clearColors} className="h-12 text-base">
                    <Trash2 className="mr-2" />
                    Clear All
                </Button>
                {onFinish && (
                    <Button onClick={handleFinish} className="h-12 text-base bg-green-500 hover:bg-green-600">
                        <Check className="mr-2" />
                        Done
                    </Button>
                )}
            </div>
      </div>
    </div>
  );
}

export const ColoringPage = React.memo(ColoringPageComponent);
