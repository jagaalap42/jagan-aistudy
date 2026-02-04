'use client'

import { useRouter } from 'next/navigation';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { quizHistory } from '@/lib/data';
import { format } from 'date-fns';

function getBadgeVariant(score: number, total: number): 'default' | 'secondary' | 'destructive' {
    const percentage = (score / total) * 100;
    if (percentage >= 80) return 'default';
    if (percentage >= 50) return 'secondary';
    return 'destructive';
}

export default function HistoryPage() {
    const router = useRouter();
    const sortedHistory = [...quizHistory].sort((a,b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());

    return (
        <div className="space-y-6">
            <div className="space-y-1.5">
                <h1 className="font-headline text-3xl font-bold">Quiz History</h1>
                <p className="text-muted-foreground">Review your past quiz attempts and performance.</p>
            </div>

            <Card>
                <CardContent className="pt-6">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Topic</TableHead>
                                <TableHead>Score</TableHead>
                                <TableHead>Percentage</TableHead>
                                <TableHead className="text-right">Date Taken</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {sortedHistory.map(quiz => (
                                <TableRow key={quiz.id} onClick={() => router.push(`/history/${quiz.id}`)} className="cursor-pointer">
                                    <TableCell className="font-medium">{quiz.topic}</TableCell>
                                    <TableCell>{quiz.score}/{quiz.total}</TableCell>
                                    <TableCell>
                                        <Badge variant={getBadgeVariant(quiz.score, quiz.total)}>
                                            {Math.round((quiz.score / quiz.total) * 100)}%
                                        </Badge>
                                    </TableCell>
                                    <TableCell className="text-right">
                                        {format(new Date(quiz.timestamp), 'PPpp')}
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
