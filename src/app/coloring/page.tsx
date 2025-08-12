import { ColoringCanvas } from '@/components/coloring-canvas';
import { Circle, Square, Star, Heart } from 'lucide-react';

const shapes = [
  { id: 'shape-1', component: <Circle size={128} strokeWidth={1} /> },
  { id: 'shape-2', component: <Square size={128} strokeWidth={1} /> },
  { id: 'shape-3', component: <Star size={128} strokeWidth={1} /> },
  { id: 'shape-4', component: <Heart size={128} strokeWidth={1} /> },
];

export default function ShapeColoringPage() {
  return (
    <ColoringCanvas
      title="Shape Coloring"
      items={shapes}
      itemType="shape"
    />
  );
}
