'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { quizQuestions as staticQuizQuestions, topics as staticTopics, QuizTopic, QuizQuestion } from '@/lib/data';
import Link from 'next/link';
import { useDoc, useUser, useFirestore, useMemoFirebase, addDocumentNonBlocking } from '@/firebase';
import { doc, collection } from 'firebase/firestore';
import { generateQuizQuestions } from '@/ai/flows/generate-quiz-questions';
import { Loader2, Wand2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export default function TakeQuizPage() {
  const router = useRouter();
  const params = useParams();
  const { toast } = useToast();
  const topicId = params.topic as string;
  
  const { user } = useUser();
  const firestore = useFirestore();

  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<{[key: number]: string}>({});
  const [isFinished, setIsFinished] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Get static topic info
  const staticTopic = staticTopics.find(t => t.id === topicId);
  // Get custom topic info from Firestore
  const topicDocRef = useMemoFirebase(
    () => (user && firestore && !staticTopic ? doc(firestore, 'users', user.uid, 'topics', topicId) : null),
    [user, firestore, staticTopic, topicId]
  );
  const { data: customTopic } = useDoc<QuizTopic>(topicDocRef);

  const topic = staticTopic || customTopic;

  useEffect(() => {
    const loadQuestions = async () => {
        if (!topic) {
            setIsLoading(false);
            return;
        }

        const staticQuestions = staticQuizQuestions[topic.id];
        if (staticQuestions) {
            setQuestions(staticQuestions);
            setIsLoading(false);
        } else if (customTopic) {
            // It's a custom topic, so generate questions
            try {
                const result = await generateQuizQuestions({ topic: customTopic.name });
                if (result && result.questions) {
                    setQuestions(result.questions);
                } else {
                    toast({ variant: 'destructive', title: 'Error', description: 'Could not generate quiz questions.' });
                }
            } catch (error) {
                console.error("Error generating quiz:", error);
                toast({ variant: 'destructive', title: 'AI Error', description: 'Failed to generate quiz questions from AI.' });
            } finally {
                setIsLoading(false);
            }
        }
    };
    loadQuestions();
  }, [topic, customTopic, toast]);


  const handleNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      finishQuiz();
    }
  };

  const finishQuiz = () => {
    if (!user || !firestore || !topic) return;

    const score = questions.reduce((acc, q, i) => {
        return selectedAnswers[i] === q.correctAnswer ? acc + 1 : acc;
    }, 0);

    const quizzesCollection = collection(firestore, 'users', user.uid, 'quizzes');
    
    addDocumentNonBlocking(quizzesCollection, {
        userId: user.uid,
        topic: topic.name,
        score: score,
        total: questions.length,
        dateTaken: new Date().toISOString(),
        questions: questions.map((q, i) => ({
            ...q,
            userAnswer: selectedAnswers[i] || '',
        })),
    });

    setIsFinished(true);
  }

  const handleAnswerSelect = (value: string) => {
    setSelectedAnswers(prev => ({
        ...prev,
        [currentQuestionIndex]: value,
    }));
  };

  if (isLoading) {
    return (
        <div className="flex flex-col items-center justify-center text-center h-64 gap-4">
            <Wand2 className="h-10 w-10 text-primary animate-pulse" />
            <h2 className="text-2xl font-bold">Generating Your Quiz...</h2>
            <p className="text-muted-foreground">The AI is crafting questions for {topic?.name}.</p>
            <Loader2 className="h-6 w-6 animate-spin mt-2" />
        </div>
    );
  }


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
