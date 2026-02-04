'use client';
import { useParams } from 'next/navigation';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { quizHistory, QuizQuestion as TQuizQuestion } from '@/lib/data';
import { CheckCircle, XCircle, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { format } from 'date-fns';

const QuestionReview = ({ q, index }: { q: TQuizQuestion; index: number }) => {
    const isCorrect = q.userAnswer === q.correctAnswer;
    return (
        <div className="border-t py-4 first:border-t-0 first:pt-0">
            <h3 className="font-semibold">{index + 1}. {q.question}</h3>
            <div className="mt-4 space-y-2">
                {q.options.map(option => {
                    const isSelected = q.userAnswer === option;
                    const isCorrectAnswer = q.correctAnswer === option;
                    let stateClass = '';
                    let Icon = null;

                    if (isCorrectAnswer) {
                        stateClass = 'bg-green-500/10 border-green-500/30 text-green-700 dark:text-green-400';
                        Icon = <CheckCircle className="mr-2 h-5 w-5 flex-shrink-0" />;
                    }
                    if (isSelected && !isCorrectAnswer) {
                        stateClass = 'bg-destructive/10 border-destructive/30 text-destructive';
                        Icon = <XCircle className="mr-2 h-5 w-5 flex-shrink-0" />;
                    }

                    if (isSelected || isCorrectAnswer) {
                         return (
                            <div key={option} className={`flex items-center rounded-md border p-3 ${stateClass}`}>
                                {Icon}
                                <span>{option}</span>
                            </div>
                        );
                    }

                    return (
                         <div key={option} className="flex items-center rounded-md border p-3 text-muted-foreground">
                            <span className="w-5 mr-2 flex-shrink-0"></span>
                            <span>{option}</span>
                        </div>
                    )

                })}
            </div>
            {!isCorrect && <p className="mt-4 rounded-md border border-amber-500/30 bg-amber-500/10 p-3 text-sm text-amber-700 dark:text-amber-400"><strong>Explanation:</strong> {q.explanation}</p>}
        </div>
    );
};


export default function QuizReviewPage() {
    const params = useParams();
    const quizId = params.quizId as string;
    const quiz = quizHistory.find(q => q.id === quizId);

    if (!quiz) {
        return (
             <div className="text-center">
                <h2 className="text-2xl font-bold">Quiz Review not found</h2>
                <p className="text-muted-foreground">This quiz could not be found in your history.</p>
                <Button asChild className="mt-4"><Link href="/history">Back to History</Link></Button>
            </div>
        )
    }

    const scorePercentage = Math.round((quiz.score / quiz.total) * 100);

    return (
        <div className="space-y-6">
            <Button variant="outline" asChild size="sm">
                <Link href="/history"><ArrowLeft className="mr-2 h-4 w-4" /> Back to History</Link>
            </Button>
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline text-2xl">{quiz.topic} Quiz Review</CardTitle>
                    <CardDescription>
                        Taken on {format(new Date(quiz.timestamp), 'PPP')}
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="mb-6 flex items-baseline gap-4">
                        <p className="font-headline text-4xl font-bold">{scorePercentage}%</p>
                        <p className="text-muted-foreground">Score: {quiz.score} / {quiz.total}</p>
                    </div>
                    <div className="space-y-4">
                        <h2 className="text-xl font-semibold">Your Answers</h2>
                        {quiz.questions.map((q, i) => (
                            <QuestionReview key={i} q={q} index={i} />
                        ))}
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}
