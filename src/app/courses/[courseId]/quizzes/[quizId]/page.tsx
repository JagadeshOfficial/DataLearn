
'use client'

import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { AlertDialog, AlertDialogAction, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";

const quiz = {
    id: 'q1',
    title: 'Python Basics Quiz',
    questions: [
        {
            id: 'q1_1',
            text: 'What is the correct file extension for Python files?',
            options: [
                { id: 'opt1', text: '.pyth' },
                { id: 'opt2', text: '.pt' },
                { id: 'opt3', text: '.py' },
                { id: 'opt4', text: '.pyt' },
            ],
            correctOption: 'opt3'
        },
        {
            id: 'q1_2',
            text: 'How do you insert COMMENTS in Python code?',
            options: [
                { id: 'opt1', text: '// This is a comment' },
                { id: 'opt2', text: '# This is a comment' },
                { id: 'opt3', text: '/* This is a comment */' },
                { id: 'opt4', text: '<!-- This is a comment -->' },
            ],
            correctOption: 'opt2'
        },
        {
            id: 'q1_3',
            text: 'Which of the following is NOT a core data type in Python?',
            options: [
                { id: 'opt1', text: 'List' },
                { id: 'opt2', text: 'Dictionary' },
                { id: 'opt3', text: 'Tuple' },
                { id: 'opt4', text: 'Class' },
            ],
            correctOption: 'opt4'
        },
    ]
}

export default function QuizPage({ params }: { params: { courseId: string, quizId: string } }) {
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [selectedAnswers, setSelectedAnswers] = useState<Record<string, string>>({});
    
    const currentQuestion = quiz.questions[currentQuestionIndex];
    const progress = ((currentQuestionIndex + 1) / quiz.questions.length) * 100;

    const handleSelectOption = (questionId: string, optionId: string) => {
        setSelectedAnswers(prev => ({...prev, [questionId]: optionId}));
    }
    
    const handleNext = () => {
        if(currentQuestionIndex < quiz.questions.length - 1) {
            setCurrentQuestionIndex(currentQuestionIndex + 1);
        }
    }

    const handlePrev = () => {
        if(currentQuestionIndex > 0) {
            setCurrentQuestionIndex(currentQuestionIndex - 1);
        }
    }
    
    return (
        <div className="flex min-h-screen items-center justify-center bg-muted/20 p-4">
            <Card className="w-full max-w-2xl shadow-2xl">
                <CardHeader>
                    <CardTitle className="font-headline text-2xl">{quiz.title}</CardTitle>
                    <CardDescription>Question {currentQuestionIndex + 1} of {quiz.questions.length}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div>
                        <Progress value={progress} className="h-2 mb-4" />
                    </div>
                    <div className="space-y-4">
                        <p className="font-semibold text-lg">{currentQuestion.text}</p>
                        <RadioGroup 
                            value={selectedAnswers[currentQuestion.id]}
                            onValueChange={(value) => handleSelectOption(currentQuestion.id, value)}
                            className="space-y-2"
                        >
                            {currentQuestion.options.map(option => (
                                <div key={option.id} className="flex items-center space-x-3 p-3 rounded-lg border bg-background hover:bg-muted transition-colors">
                                    <RadioGroupItem value={option.id} id={option.id} />
                                    <Label htmlFor={option.id} className="w-full cursor-pointer">{option.text}</Label>
                                </div>
                            ))}
                        </RadioGroup>
                    </div>
                </CardContent>
                <CardFooter className="flex justify-between">
                     <Button variant="outline" onClick={handlePrev} disabled={currentQuestionIndex === 0}>
                        <ChevronLeft className="h-4 w-4 mr-2" /> Prev
                    </Button>
                    {currentQuestionIndex < quiz.questions.length - 1 ? (
                        <Button onClick={handleNext} className="bg-accent text-accent-foreground hover:bg-accent/90">
                            Next <ChevronRight className="h-4 w-4 ml-2" />
                        </Button>
                    ) : (
                        <AlertDialog>
                            <AlertDialogTrigger asChild>
                                <Button className="bg-accent text-accent-foreground hover:bg-accent/90" disabled={Object.keys(selectedAnswers).length !== quiz.questions.length}>
                                    Submit Quiz
                                </Button>
                            </AlertDialogTrigger>
                            <AlertDialogContent>
                                <AlertDialogHeader>
                                <AlertDialogTitle>Confirm Submission</AlertDialogTitle>
                                <AlertDialogDescription>
                                    Are you sure you want to submit your answers? You won't be able to change them after this.
                                </AlertDialogDescription>
                                </AlertDialogHeader>
                                <AlertDialogFooter>
                                    <AlertDialogAction>Confirm & View Results</AlertDialogAction>
                                </AlertDialogFooter>
                            </AlertDialogContent>
                        </AlertDialog>
                    )}
                </CardFooter>
            </Card>
        </div>
    );
}
