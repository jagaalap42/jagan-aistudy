'use client';

import { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { quizQuestions, topics } from '@/lib/data';
import Link from 'next/link';

export default function TakeQuizPage() {
  const router = useRouter();
  const params = useParams();
  const topicId = params.topic as string;
  const topic = topics.find(t => t.id === topicId);
  const questions = quizQuestions[topicId] || [];

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<{[key: number]: string}>({});
  const [isFinished, setIsFinished] = useState(false);

  const handleNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      setIsFinished(true);
      // In a real app, you would save the quiz result here.
    }
  };

  const handleAnswerSelect = (value: string) => {
    setSelectedAnswers(prev => ({
        ...prev,
        [currentQuestionIndex]: value,
    }));
  };

  if (!topic || questions.length === 0) {
    return (
        <div className="text-center">
            <h2 className="text-2xl font-bold">Quiz not found</h2>
            <p className="text-muted-foreground">This quiz topic does not exist or has no questions.</p>
            <Button asChild className="mt-4"><Link href="/quiz">Back to Quizzes</Link></Button>
        </div>
    );
  }
  
  const currentQuestion = questions[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / questions.length) * 100;

  if (isFinished) {
    const score = questions.reduce((acc, q, i) => {
        return selectedAnswers[i] === q.correctAnswer ? acc + 1 : acc;
    }, 0);

    return (
      <Card className="max-w-2xl mx-auto">
        <CardHeader className="text-center">
          <CardTitle className="font-headline text-3xl">Quiz Complete!</CardTitle>
          <CardDescription>You've finished the {topic.name} quiz.</CardDescription>
        </CardHeader>
        <CardContent className="text-center space-y-6">
            <p className="font-headline text-6xl font-bold">{Math.round((score / questions.length) * 100)}%</p>
            <p className="text-xl text-muted-foreground">You scored {score} out of {questions.length}</p>
            <div className="flex gap-4 justify-center">
                <Button onClick={() => router.push('/quiz')}>Take Another Quiz</Button>
                <Button variant="outline" onClick={() => router.push('/dashboard')}>Go to Dashboard</Button>
            </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
        <div className="space-y-2 text-center">
            <h1 className="font-headline text-3xl font-bold">{topic.name} Quiz</h1>
            <p className="text-muted-foreground">Question {currentQuestionIndex + 1} of {questions.length}</p>
        </div>
        <Progress value={progress} />
        <Card>
            <CardHeader>
                <CardTitle className="leading-snug">
                    {currentQuestion.question}
                </CardTitle>
            </CardHeader>
            <CardContent>
                <RadioGroup 
                    onValueChange={handleAnswerSelect}
                    value={selectedAnswers[currentQuestionIndex]}
                    className="space-y-4"
                >
                    {currentQuestion.options.map(option => (
                        <Label key={option} htmlFor={option} className="flex items-center space-x-3 rounded-md border p-4 hover:bg-accent has-[div:first-child:has([data-state=checked])]:border-primary has-[div:first-child:has([data-state=checked])]:bg-primary/5 cursor-pointer">
                            <RadioGroupItem value={option} id={option} />
                            <span className="text-base">{option}</span>
                        </Label>
                    ))}
                </RadioGroup>
            </CardContent>
        </Card>
        <div className="flex justify-end">
            <Button onClick={handleNext} disabled={!selectedAnswers[currentQuestionIndex]}>
                {currentQuestionIndex < questions.length - 1 ? 'Next Question' : 'Finish Quiz'}
            </Button>
        </div>
    </div>
  );
}
