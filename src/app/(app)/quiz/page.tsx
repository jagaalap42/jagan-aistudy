import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { topics } from '@/lib/data';
import * as Icons from 'lucide-react';
import { PlusCircle } from 'lucide-react';

const LucideIcon = ({ name, className }: { name: string; className?: string }) => {
  const Icon = (Icons as any)[name];
  if (!Icon) return null;
  return <Icon className={className} />;
};

export default function QuizPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1.5">
          <h1 className="font-headline text-3xl font-bold">Quizzes</h1>
          <p className="text-muted-foreground">Choose a topic to test your knowledge or create your own.</p>
        </div>
        <Button asChild>
          <Link href="/quiz/create">
            <PlusCircle />
            <span>Create Topic</span>
          </Link>
        </Button>
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {topics.map(topic => (
          <Card key={topic.id} className="flex flex-col">
            <CardHeader className="flex-row items-center gap-4 pb-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <LucideIcon name={topic.icon} className="h-6 w-6 text-primary" />
              </div>
              <CardTitle className="font-headline">{topic.name}</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-1 flex-col justify-between gap-4">
              <CardDescription>{topic.description}</CardDescription>
              <Button asChild className="w-full">
                <Link href={`/quiz/${topic.id}`}>Start Quiz</Link>
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
