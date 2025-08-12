import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Calculator, Palette, Hash, CaseSensitive, ArrowRight } from 'lucide-react';

const activities = [
  {
    title: 'Math Quiz',
    description: 'Challenge yourself with fun math problems.',
    href: '/quiz',
    icon: <Calculator className="w-8 h-8" />,
  },
  {
    title: 'Shape Coloring',
    description: 'Unleash your creativity with colorful shapes.',
    href: '/coloring',
    icon: <Palette className="w-8 h-8" />,
  },
  {
    title: 'Number Coloring',
    description: 'Learn numbers by coloring them in.',
    href: '/number-coloring',
    icon: <Hash className="w-8 h-8" />,
  },
  {
    title: 'Alphabet Fun',
    description: 'Master the ABCs in a playful way.',
    href: '/alphabet',
    icon: <CaseSensitive className="w-8 h-8" />,
  },
];

export default function Home() {
  return (
    <main className="flex flex-col items-center p-4 sm:p-6 md:p-8 min-h-screen bg-background text-foreground">
      <div className="w-full max-w-7xl mx-auto">
        <header className="text-center py-12 md:py-16">
          <h1 className="text-5xl md:text-7xl font-extrabold text-primary tracking-tighter">
            Learning Universe
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground mt-4 max-w-3xl mx-auto">
            An engaging platform for kids to explore math, colors, and the alphabet in a fun, interactive way.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {activities.map((activity) => (
            <Link href={activity.href} key={activity.title} className="group">
              <Card className="h-full bg-card border-2 border-transparent transition-all duration-300 hover:border-primary hover:shadow-2xl hover:-translate-y-1">
                <CardHeader className="flex flex-row items-center gap-4 space-y-0 pb-2">
                  <div className="p-3 rounded-full bg-primary/10 text-primary">
                    {activity.icon}
                  </div>
                  <CardTitle className="text-xl font-bold">{activity.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base text-muted-foreground mb-4">
                    {activity.description}
                  </CardDescription>
                  <Button variant="ghost" className="w-full justify-start p-0 h-auto text-sm text-primary group-hover:underline">
                    Start Learning
                    <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
                  </Button>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
