'use client';

import { useState } from 'react';
import { personalizedCourseRecommendations } from '@/ai/flows/personalized-course-recommendations';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Wand2 } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';

export function RecommendationForm() {
  const [learningHistory, setLearningHistory] = useState('');
  const [interests, setInterests] = useState('');
  const [recommendations, setRecommendations] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    setRecommendations('');

    try {
      const result = await personalizedCourseRecommendations({ learningHistory, interests });
      setRecommendations(result.courseRecommendations);
    } catch (err) {
      setError('Failed to get recommendations. Please try again.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="shadow-lg border-accent/50">
        <CardHeader>
            <div className="flex items-center gap-3">
                <Wand2 className="h-8 w-8 text-accent" />
                <div>
                    <CardTitle className="font-headline text-2xl">Personalized Recommendations</CardTitle>
                    <CardDescription>Let our AI guide you to the perfect next course.</CardDescription>
                </div>
            </div>
        </CardHeader>
        <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                    <Label htmlFor="learning-history">Your Learning History</Label>
                    <Textarea
                        id="learning-history"
                        placeholder="e.g., Completed courses on Python basics, SQL fundamentals."
                        value={learningHistory}
                        onChange={(e) => setLearningHistory(e.target.value)}
                        required
                    />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="interests">Your Interests</Label>
                    <Textarea
                        id="interests"
                        placeholder="e.g., Interested in machine learning, deep learning, and natural language processing."
                        value={interests}
                        onChange={(e) => setInterests(e.target.value)}
                        required
                    />
                </div>
                <Button type="submit" disabled={isLoading} className="w-full sm:w-auto bg-accent text-accent-foreground hover:bg-accent/90">
                    {isLoading ? 'Generating...' : 'Get Recommendations'}
                </Button>
            </form>

            {error && (
                <Alert variant="destructive" className="mt-6">
                    <AlertTitle>Error</AlertTitle>
                    <AlertDescription>{error}</AlertDescription>
                </Alert>
            )}

            {recommendations && (
                <div className="mt-6">
                    <h3 className="text-lg font-semibold font-headline mb-2">Recommended for you:</h3>
                    <div className="text-sm text-foreground/80 rounded-md border bg-muted/50 p-4 space-y-2">
                        {recommendations.split('\n').filter(line => line.trim() !== '').map((line, index) => (
                            <p key={index}>{line}</p>
                        ))}
                    </div>
                </div>
            )}
        </CardContent>
    </Card>
  );
}
