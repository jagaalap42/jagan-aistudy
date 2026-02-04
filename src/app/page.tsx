import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Bot, PenSquare, BarChart } from 'lucide-react';
import { Logo } from '@/components/logo';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Home() {
  const heroImage = PlaceHolderImages.find(p => p.id === 'hero-image');

  const features = [
    {
      icon: <Bot className="h-10 w-10 text-primary" />,
      title: 'AI Chatbot Tutor',
      description: 'Get instant help and explanations for any topic, anytime.',
    },
    {
      icon: <PenSquare className="h-10 w-10 text-primary" />,
      title: 'Customizable Quizzes',
      description: 'Generate quizzes on topics you choose to test your knowledge.',
    },
    {
      icon: <BarChart className="h-10 w-10 text-primary" />,
      title: 'Track Your Progress',
      description: 'Monitor your quiz history and performance on your personal dashboard.',
    },
  ];

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-14 items-center justify-between">
          <Logo />
          <nav className="flex items-center gap-2">
            <Button variant="ghost" asChild>
              <Link href="/login">Login</Link>
            </Button>
            <Button asChild>
              <Link href="/signup">Get Started</Link>
            </Button>
          </nav>
        </div>
      </header>

      <main className="flex-1">
        <section className="container grid items-center gap-6 pb-8 pt-6 md:py-10">
          <div className="mx-auto flex max-w-5xl flex-col items-center gap-8 text-center">
            <h1 className="font-headline text-4xl font-extrabold tracking-tighter md:text-6xl">
              Unlock Your Learning Potential with <span className="text-primary">StudyBuddy AI</span>
            </h1>
            <p className="max-w-2xl text-lg text-muted-foreground">
              Your personal AI-powered tutor for interactive learning, custom quizzes, and progress tracking. Master any subject with ease.
            </p>
            <div className="flex gap-4">
              <Button size="lg" asChild>
                <Link href="/signup">Sign Up for Free</Link>
              </Button>
            </div>
          </div>
        </section>

        {heroImage && (
          <section className="container">
            <div className="relative mx-auto max-w-6xl overflow-hidden rounded-2xl border shadow-lg">
              <Image
                src={heroImage.imageUrl}
                alt={heroImage.description}
                width={1200}
                height={600}
                className="aspect-[2/1] w-full object-cover"
                data-ai-hint={heroImage.imageHint}
              />
            </div>
          </section>
        )}

        <section id="features" className="container space-y-12 py-16 md:py-24">
          <div className="mx-auto flex max-w-3xl flex-col items-center gap-4 text-center">
            <h2 className="font-headline text-3xl font-bold md:text-4xl">Features for Success</h2>
            <p className="text-muted-foreground md:text-xl">
              Everything you need to boost your grades and understanding.
            </p>
          </div>
          <div className="mx-auto grid justify-center gap-8 sm:grid-cols-2 md:max-w-5xl md:grid-cols-3">
            {features.map((feature, i) => (
              <Card key={i} className="text-center transition-transform hover:scale-105 hover:shadow-xl">
                <CardHeader>
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                    {feature.icon}
                  </div>
                </CardHeader>
                <CardContent className="flex flex-col gap-2">
                  <CardTitle className="font-headline text-xl">{feature.title}</CardTitle>
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t">
        <div className="container flex h-16 items-center justify-between">
          <Logo />
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} StudyBuddy AI. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
