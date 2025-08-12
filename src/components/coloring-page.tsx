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
  
  // Assign unique IDs to fillable elements
  const getProcessedSvg = useCallback((svgString: string) => {
    const parser = new DOMParser();
    const svgDoc = parser.parseFromString(svgString, "image/svg+xml");
    const elements = svgDoc.querySelectorAll('[data-fillable="true"]');
    elements.forEach((el, index) => {
      const element = el as SVGElement;
      const id = `fillable-${index}`;
      element.setAttribute('id', id);

      if (!element.getAttribute('fill')) {
        element.setAttribute('fill', 'transparent');
      }
      if (!element.getAttribute('stroke')) {
        element.setAttribute('stroke', 'black');
      }
      if (!element.getAttribute('stroke-width')) {
        element.setAttribute('stroke-width', '1');
      }
    });
    return new XMLSerializer().serializeToString(svgDoc.documentElement);
  }, []);

  const [internalSvgContent, setInternalSvgContent] = useState(() => getProcessedSvg(svgContent));
  
  useEffect(() => {
    setInternalSvgContent(getProcessedSvg(svgContent));
    setFills({});
  }, [svgContent, getProcessedSvg]);
  
  useEffect(() => {
    const container = svgContainerRef.current;
    if (container) {
      Object.entries(fills).forEach(([id, color]) => {
        const el = container.querySelector(`#${id}`);
        if (el) {
          (el as SVGElement).setAttribute('fill', color);
        }
      });
    }
  }, [fills]);


  const handleColorClick = (event: React.MouseEvent<HTMLDivElement>) => {
    let target = event.target as SVGElement;
    
    if (target.tagName === 'svg') {
      return;
    }
    
    if (!target.dataset.fillable) {
      const parent = target.closest<SVGElement>('[data-fillable="true"]');
      if (parent) {
        target = parent;
      }
    }
    
    if (target.dataset.fillable === 'true' && target.id) {
      setFills(prevFills => ({
        ...prevFills,
        [target.id]: selectedColor
      }));
       target.setAttribute('fill', selectedColor);
    }
  };
  
  const clearColors = () => {
    setFills({});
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

  return (
    <div className="flex flex-col items-center gap-8 w-full">
        <div
            ref={svgContainerRef}
            onClick={handleColorClick}
            className="w-full max-w-2xl aspect-square border-4 border-primary rounded-lg shadow-2xl p-4 bg-white cursor-pointer"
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
