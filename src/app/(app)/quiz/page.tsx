'use client';

import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { topics as staticTopics, QuizTopic } from '@/lib/data';
import *s as Icons from 'lucide-react';
import { PlusCircle } from 'lucide-react';
import { useCollection, useUser, useFirestore, useMemoFirebase } from '@/firebase';
import { collection } from 'firebase/firestore';
import { Skeleton } from '@/components/ui/skeleton';

const LucideIcon = ({ name, className }: { name: string; className?: string }) => {
  const Icon = (Icons as any)[name];
  if (!Icon) return null;
  return <Icon className={className} />;
};

const TopicSkeleton = () => (
    <Card className="flex flex-col">
        <CardHeader className="flex-row items-center gap-4 pb-4">
            <Skeleton className="h-12 w-12 rounded-lg" />
            <Skeleton className="h-6 w-32" />
        </CardHeader>
        <CardContent className="flex flex-1 flex-col justify-between gap-4">
            <div className="space-y-2">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-5/6" />
            </div>
            <Skeleton className="h-10 w-full" />
        </CardContent>
    </Card>
);


export default function QuizPage() {
    const { user } = useUser();
    const firestore = useFirestore();
    
    const userTopicsQuery = useMemoFirebase(
        () => (user ? collection(firestore, 'users', user.uid, 'topics') : null),
        [user, firestore]
    );

    const { data: customTopics, isLoading } = useCollection<QuizTopic>(userTopicsQuery);

    const allTopics = [...staticTopics, ...(customTopics || [])];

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
        {isLoading && Array.from({ length: 4 }).map((_, i) => <TopicSkeleton key={i} />)}
        
        {!isLoading && allTopics.map(topic => (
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
                <Link href={`/quiz/${topic.id}`}>{staticTopics.some(t => t.id === topic.id) ? 'Start Quiz' : 'Generate & Start'}</Link>
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
