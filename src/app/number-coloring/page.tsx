import { ColoringCanvas } from '@/components/coloring-canvas';

const numbers = Array.from({ length: 30 }, (_, i) => {
  const num = i + 1;
  return {
    id: `number-${num}`,
    component: <span className="text-7xl font-bold">{num}</span>,
  };
});

export default function NumberColoringPage() {
  return (
    <ColoringCanvas
      title="Number Coloring"
      items={numbers}
      itemType="number"
    />
  );
}
