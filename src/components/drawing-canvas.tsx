'use client';

import React, { useRef, useEffect, useState } from 'react';
import { ColorPalette } from './color-palette';
import { Button } from './ui/button';
import { Eraser, Trash2 } from 'lucide-react';

interface DrawingCanvasProps {
  children: React.ReactNode;
}

export function DrawingCanvas({ children }: DrawingCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const contextRef = useRef<CanvasRenderingContext2D | null>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [selectedColor, setSelectedColor] = useState('#8B5CF6');
  const [lineWidth, setLineWidth] = useState(5);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const context = canvas.getContext('2d');
    if (!context) return;
    
    context.lineCap = 'round';
    context.lineJoin = 'round';
    contextRef.current = context;
  }, []);

  useEffect(() => {
    if (contextRef.current) {
        contextRef.current.strokeStyle = selectedColor;
        contextRef.current.lineWidth = lineWidth;
    }
  }, [selectedColor, lineWidth]);

  const startDrawing = (event: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    const { offsetX, offsetY } = getCoords(event);
    if (contextRef.current) {
        contextRef.current.beginPath();
        contextRef.current.moveTo(offsetX, offsetY);
        setIsDrawing(true);
    }
  };

  const endDrawing = () => {
    if (contextRef.current) {
        contextRef.current.closePath();
        setIsDrawing(false);
    }
  };

  const draw = (event: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;
    const { offsetX, offsetY } = getCoords(event);
    if (contextRef.current) {
        contextRef.current.lineTo(offsetX, offsetY);
        contextRef.current.stroke();
    }
  };

  const getCoords = (event: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return { offsetX: 0, offsetY: 0 };
    
    if ('touches' in event.nativeEvent) {
      return {
        offsetX: event.nativeEvent.touches[0].pageX - canvas.offsetLeft,
        offsetY: event.nativeEvent.touches[0].pageY - canvas.offsetTop,
      };
    }
    return {
        offsetX: event.nativeEvent.offsetX,
        offsetY: event.nativeEvent.offsetY
    };
  }

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    const context = contextRef.current;
    if (canvas && context) {
      context.clearRect(0, 0, canvas.width, canvas.height);
    }
  };
  
  const setEraser = () => {
    setSelectedColor('#FFF'); // White to erase on a white background
    setLineWidth(20);
  };

  return (
    <div className="flex flex-col items-center gap-8 w-full">
      <div className="relative w-full max-w-2xl aspect-square border-4 border-primary rounded-lg shadow-2xl overflow-hidden bg-white">
        <div className="absolute inset-0 flex items-center justify-center text-gray-200 text-9xl font-extrabold -z-1 pointer-events-none">
            {children}
        </div>
        <canvas
          ref={canvasRef}
          width={800}
          height={800}
          onMouseDown={startDrawing}
          onMouseUp={endDrawing}
          onMouseMove={draw}
          onTouchStart={startDrawing}
          onTouchEnd={endDrawing}
          onTouchMove={draw}
          className="w-full h-full cursor-crosshair"
        />
      </div>
      <div className="w-full max-w-xl flex flex-col gap-4">
        <ColorPalette selectedColor={selectedColor} onColorSelect={(color) => {
            setLineWidth(5);
            setSelectedColor(color)
        }} />
        <div className="flex justify-center gap-4">
            <Button variant="outline" onClick={setEraser}>
                <Eraser className="mr-2" />
                Eraser
            </Button>
            <Button variant="destructive" onClick={clearCanvas}>
                <Trash2 className="mr-2" />
                Clear All
            </Button>
        </div>
      </div>
    </div>
  );
}
