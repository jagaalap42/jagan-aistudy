'use client';
import Link from 'next/link';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { ArrowUpRight, Bot, PenSquare } from 'lucide-react';
import { quizHistory } from '@/lib/data';
import { format } from 'date-fns';
import PerformanceChart from '@/components/performance-chart';
import { useDoc, useUser, useFirestore, useMemoFirebase } from '@/firebase';
import { doc } from 'firebase/firestore';

export default function DashboardPage() {
  const recentQuizzes = [...quizHistory].sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()).slice(0, 3);
  const { user } = useUser();
  const firestore = useFirestore();
  const userDocRef = useMemoFirebase(() => user ? doc(firestore, 'users', user.uid) : null, [user, firestore]);
  const { data: userProfile } = useDoc(userDocRef);

  const displayName = userProfile?.name || user?.displayName || user?.email || 'User';

  return (
    <div className="flex flex-col gap-6">
      <div className="space-y-1.5">
        <h1 className="font-headline text-3xl font-bold">Welcome Back, {displayName}!</h1>
        <p className="text-muted-foreground">Here's a snapshot of your learning journey.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card className="flex flex-col">
          <CardHeader>
            <CardTitle>Start Learning</CardTitle>
            <CardDescription>Jump right into a new quiz or chat with your AI tutor.</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-1 flex-col justify-end gap-4">
            <Button asChild size="lg" className="justify-start gap-4">
              <Link href="/quiz">
                <PenSquare className="h-5 w-5" />
                <span>Start a New Quiz</span>
              </Link>
            </Button>
            <Button asChild size="lg" variant="secondary" className="justify-start gap-4">
              <Link href="/chat">
                <Bot className="h-5 w-5" />
                <span>Chat with AI Tutor</span>
              </Link>
            </Button>
          </CardContent>
        </Card>
        
        <Card className="lg:col-span-2">
            <CardHeader>
                <CardTitle>Quiz Performance</CardTitle>
                <CardDescription>Your average scores over the last few quizzes.</CardDescription>
            </CardHeader>
            <CardContent>
                <PerformanceChart />
            </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Recent Quizzes</CardTitle>
            <CardDescription>A look at your most recent quiz attempts.</CardDescription>
          </div>
          <Button asChild variant="outline" size="sm">
            <Link href="/history">
              View All
              <ArrowUpRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Topic</TableHead>
                <TableHead className="hidden sm:table-cell">Score</TableHead>
                <TableHead>Date</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {recentQuizzes.map(quiz => (
                <TableRow key={quiz.id}>
                  <TableCell className="font-medium">{quiz.topic}</TableCell>
                  <TableCell className="hidden sm:table-cell">
                    {quiz.score}/{quiz.total} ({Math.round((quiz.score / quiz.total) * 100)}%)
                  </TableCell>
                  <TableCell>
                    {format(new Date(quiz.timestamp), 'PPP')}
                  </TableCell>
                   <TableCell className="text-right">
                      <Button asChild variant="ghost" size="sm">
                          <Link href={`/history/${quiz.id}`}>Review</Link>
                      </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
