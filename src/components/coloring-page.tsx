'use client';

import React, { useState, useRef, useEffect, useCallback } from 'react';
import { ColorPalette } from './color-palette';
import { Button } from './ui/button';
import { Eraser, Trash2 } from 'lucide-react';

interface ColoringPageProps {
  svgContent: string;
}

export function ColoringPage({ svgContent }: ColoringPageProps) {
  const [selectedColor, setSelectedColor] = useState('#8B5CF6');
  const [fills, setFills] = useState<Record<string, string>>({});
  const svgContainerRef = useRef<HTMLDivElement>(null);
  const [internalSvgContent, setInternalSvgContent] = useState('');

  const getProcessedSvg = useCallback((svgString: string, currentFills: Record<string, string>) => {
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

      // Apply color from fills state or default to transparent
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
  }, []);

  useEffect(() => {
    // When svgContent changes (e.g., new shape), reset everything
    const initialFills = {};
    setFills(initialFills);
    setInternalSvgContent(getProcessedSvg(svgContent, initialFills));
  }, [svgContent, getProcessedSvg]);

  useEffect(() => {
    // When fills state changes, re-process the SVG to apply the new colors
    // This is the key to persisting colors across re-renders
    setInternalSvgContent(getProcessedSvg(svgContent, fills));
  }, [fills, svgContent, getProcessedSvg]);

  const handleColorClick = (event: React.MouseEvent<HTMLDivElement>) => {
    let target = event.target as SVGElement;
    
    // Find the closest parent that is fillable
    const fillableParent = target.closest<SVGElement>('[data-fillable="true"]');
    if (fillableParent) {
      target = fillableParent;
    }
    
    if (target.dataset.fillable === 'true' && target.id) {
      setFills(prevFills => ({
        ...prevFills,
        [target.id]: selectedColor
      }));
    }
  };
  
  const clearColors = () => {
    setFills({});
  }

  const setEraser = () => {
    setSelectedColor('transparent');
  };

  return (
    <div className="flex flex-col items-center gap-8 w-full">
        <div
            ref={svgContainerRef}
            onClick={handleColorClick}
            className="w-full max-w-3xl aspect-square border-4 border-primary rounded-lg shadow-2xl p-4 bg-white cursor-pointer"
            dangerouslySetInnerHTML={{ __html: internalSvgContent }}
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
