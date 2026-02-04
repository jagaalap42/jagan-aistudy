'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import * as Icons from 'lucide-react';
import { useUser, useFirestore, addDocumentNonBlocking } from '@/firebase';
import { collection } from 'firebase/firestore';
import { useToast } from '@/hooks/use-toast';

const availableIcons = [
  'Sigma', 'Globe', 'Dna', 'BookOpen', 'Code', 'Brain', 'Atom', 'FlaskConical', 'Milestone', 'Landmark', 'Palette', 'Music', 'Calculator',
];

const LucideIcon = ({ name, className }: { name: string; className?: string }) => {
    const Icon = (Icons as any)[name];
    if (!Icon) return null;
    return <Icon className={className} />;
};


export default function CreateQuizTopicPage() {
  const router = useRouter();
  const { user } = useUser();
  const firestore = useFirestore();
  const { toast } = useToast();

  const [topicName, setTopicName] = useState('');
  const [description, setDescription] = useState('');
  const [icon, setIcon] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !firestore) return;
    
    setIsSubmitting(true);

    try {
        const topicsCollection = collection(firestore, 'users', user.uid, 'topics');
        await addDocumentNonBlocking(topicsCollection, {
            name: topicName,
            description,
            icon,
            userId: user.uid,
        });

        toast({
            title: 'Topic Created!',
            description: `"${topicName}" has been added to your quizzes.`,
        });

        router.push('/quiz');
    } catch (error) {
        console.error('Error creating topic: ', error);
        toast({
            variant: 'destructive',
            title: 'Uh oh!',
            description: 'Could not create topic. Please try again.',
        })
    } finally {
        setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
       <Button variant="outline" asChild size="sm">
            <Link href="/quiz"><ArrowLeft className="mr-2 h-4 w-4" /> Back to Quizzes</Link>
        </Button>
      <Card className="max-w-2xl mx-auto">
        <CardHeader>
          <CardTitle className="font-headline text-2xl">Create a New Quiz Topic</CardTitle>
          <CardDescription>
            Fill out the form below to add a new topic to the quiz library.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="topic-name">Topic Name</Label>
              <Input
                id="topic-name"
                value={topicName}
                onChange={e => setTopicName(e.target.value)}
                placeholder="e.g., Quantum Physics"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                value={description}
                onChange={e => setDescription(e.target.value)}
                placeholder="A brief summary of what this topic covers."
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="icon">Topic Icon</Label>
              <Select onValueChange={setIcon} value={icon} required>
                <SelectTrigger id="icon">
                  <SelectValue placeholder="Select an icon" />
                </SelectTrigger>
                <SelectContent>
                  {availableIcons.map(iconName => (
                    <SelectItem key={iconName} value={iconName}>
                      <div className="flex items-center gap-2">
                        <LucideIcon name={iconName} className="h-4 w-4" />
                        <span>{iconName}</span>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="flex justify-end">
              <Button type="submit" disabled={!topicName || !description || !icon || isSubmitting}>
                {isSubmitting ? 'Creating...' : 'Create Topic'}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
