import { ColoringCanvas } from '@/components/coloring-canvas';
import { Circle, Square, Star, Heart } from 'lucide-react';

const shapes = [
  { id: 'shape-1', component: <Circle size={64} strokeWidth={2} /> },
  { id: 'shape-2', component: <Square size={64} strokeWidth={2} /> },
  { id: 'shape-3', component: <Star size={64} strokeWidth={2} /> },
  { id: 'shape-4', component: <Heart size={64} strokeWidth={2} /> },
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
