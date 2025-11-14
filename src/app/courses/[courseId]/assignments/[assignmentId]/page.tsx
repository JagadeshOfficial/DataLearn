
'use client'

import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { UploadCloud, ChevronLeft, FileText, CheckCircle } from "lucide-react";
import Link from 'next/link';
import { useToast } from '@/hooks/use-toast';

// Mock data, in a real app this would come from an API
const assignment = {
    id: 'a1',
    courseId: 'python-for-ds',
    title: 'Final Project: Data Analysis Report',
    description: 'Submit your final data analysis report in PDF format. Please also include any code you wrote in a zip file.'
};

export default function AssignmentSubmissionPage({ params }: { params: { courseId: string, assignmentId: string } }) {
    const [file, setFile] = useState<File | null>(null);
    const [comments, setComments] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);
    const { toast } = useToast();

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files) {
            setFile(e.target.files[0]);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!file) {
            toast({
                title: 'No file selected',
                description: 'Please select a file to upload.',
                variant: 'destructive',
            });
            return;
        }

        setIsSubmitting(true);
        // Mock submission logic
        await new Promise(resolve => setTimeout(resolve, 1500));
        setIsSubmitting(false);
        setIsSubmitted(true);
        toast({
            title: 'Submission Successful!',
            description: 'Your assignment has been submitted.',
        });
    };
    
    if (isSubmitted) {
        return (
             <div className="flex min-h-screen items-center justify-center bg-muted/20 p-4">
                <Card className="w-full max-w-2xl text-center shadow-2xl">
                     <CardHeader>
                        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
                             <CheckCircle className="h-10 w-10 text-green-600" />
                        </div>
                        <CardTitle className="font-headline text-2xl mt-4">Assignment Submitted!</CardTitle>
                        <CardDescription>Your work has been successfully uploaded. Your instructor will review it shortly.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Button asChild>
                            <Link href={`/courses/${params.courseId}`}>Back to Course</Link>
                        </Button>
                    </CardContent>
                </Card>
            </div>
        )
    }

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="mb-4">
                 <Link href={`/courses/${params.courseId}`} className="flex items-center text-sm text-muted-foreground hover:text-foreground">
                    <ChevronLeft className="h-4 w-4 mr-1" />
                    Back to Course
                </Link>
            </div>
             <Card className="w-full max-w-3xl mx-auto shadow-lg">
                <CardHeader>
                    <CardTitle className="font-headline text-2xl">{assignment.title}</CardTitle>
                    <CardDescription>{assignment.description}</CardDescription>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="space-y-2">
                            <Label htmlFor="file-upload">Upload Your File</Label>
                            <div className="flex items-center justify-center w-full">
                                <label htmlFor="file-upload" className="flex flex-col items-center justify-center w-full h-48 border-2 border-dashed rounded-lg cursor-pointer bg-muted/50 hover:bg-muted/80 transition-colors">
                                    {file ? (
                                        <div className="text-center">
                                            <FileText className="h-12 w-12 mx-auto text-accent"/>
                                            <p className="mt-2 font-semibold text-foreground">{file.name}</p>
                                            <p className="text-xs text-muted-foreground">{Math.round(file.size / 1024)} KB</p>
                                        </div>
                                    ) : (
                                        <div className="flex flex-col items-center justify-center pt-5 pb-6">
                                            <UploadCloud className="h-10 w-10 mb-3 text-muted-foreground" />
                                            <p className="mb-2 text-sm text-muted-foreground"><span className="font-semibold">Click to upload</span> or drag and drop</p>
                                            <p className="text-xs text-muted-foreground">PDF, ZIP, IPYNB, etc. (MAX. 50MB)</p>
                                        </div>
                                    )}
                                    <Input id="file-upload" type="file" className="hidden" onChange={handleFileChange} />
                                </label>
                            </div>
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="comments">Comments (Optional)</Label>
                            <Textarea
                                id="comments"
                                placeholder="Add any comments for your instructor..."
                                value={comments}
                                onChange={(e) => setComments(e.target.value)}
                                rows={4}
                            />
                        </div>
                        <Button type="submit" disabled={isSubmitting || !file} className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
                            {isSubmitting ? 'Submitting...' : 'Submit Assignment'}
                        </Button>
                    </form>
                </CardContent>
            </Card>
        </div>
    );
}
