import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Calculator, Palette, Hash, CaseSensitive } from 'lucide-react';

const activities = [
  {
    title: 'Math Quiz',
    description: 'Answer fun math questions!',
    href: '/quiz',
    icon: <Calculator className="w-16 h-16 text-primary" />,
  },
  {
    title: 'Shape Coloring',
    description: 'Color cool shapes!',
    href: '/coloring',
    icon: <Palette className="w-16 h-16 text-primary" />,
  },
  {
    title: 'Number Coloring',
    description: 'Color numbers from 1 to 30!',
    href: '/number-coloring',
    icon: <Hash className="w-16 h-16 text-primary" />,
  },
  {
    title: 'Alphabet Fun',
    description: 'Learn your ABCs!',
    href: '/alphabet',
    icon: <CaseSensitive className="w-16 h-16 text-primary" />,
  },
];

export default function Home() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen p-4 sm:p-8">
      <div className="text-center mb-12">
        <h1 className="text-6xl md:text-8xl font-bold text-white drop-shadow-[0_4px_4px_rgba(0,0,0,0.25)]">
          Math Kids
        </h1>
        <p className="text-2xl md:text-3xl text-white mt-4 font-medium drop-shadow-[0_2px_2px_rgba(0,0,0,0.25)]">
          Let's have some fun with learning!
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 w-full max-w-6xl">
        {activities.map((activity) => (
          <Link href={activity.href} key={activity.title} className="group">
            <Card className="h-full transform transition-transform duration-300 group-hover:scale-105 group-hover:shadow-2xl group-hover:rotate-[-2deg] flex flex-col items-center justify-center text-center p-6 border-4 border-white shadow-xl">
              <CardHeader className="flex flex-col items-center gap-4">
                {activity.icon}
                <CardTitle className="text-3xl">{activity.title}</CardTitle>
              </CardHeader>
              <CardDescription className="text-lg">
                {activity.description}
              </CardDescription>
            </Card>
          </Link>
        ))}
      </div>
    </main>
  );
}
