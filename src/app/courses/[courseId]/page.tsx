import { getCourseById } from '@/lib/data';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { CheckCircle, Lock, PlayCircle, Book } from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { user } from '@/lib/data';

export default function SingleCoursePage({ params }: { params: { courseId: string } }) {
    const course = getCourseById(params.courseId);

    if (!course) {
        notFound();
    }
    
    const isEnrolled = user.inProgressCourses.includes(course.id) || user.completedCourses.includes(course.id);

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="grid md:grid-cols-3 gap-8">
                <div className="md:col-span-2 space-y-6">
                    <div className="space-y-2">
                        <p className="text-accent font-semibold">{course.level}</p>
                        <h1 className="text-4xl font-bold font-headline">{course.title}</h1>
                        <p className="text-lg text-muted-foreground">{course.description}</p>
                    </div>

                    <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                        <span>Instructor: <span className="font-medium text-foreground">{course.instructor.name}</span></span>
                        <span>Duration: <span className="font-medium text-foreground">{course.duration}</span></span>
                    </div>
                    
                    <Image
                        src={course.thumbnail.imageUrl}
                        alt={course.thumbnail.description}
                        width={1200}
                        height={675}
                        className="w-full rounded-lg object-cover aspect-video"
                        data-ai-hint={course.thumbnail.imageHint}
                    />
                    
                    <Card>
                        <CardContent className="p-6">
                            <h2 className="text-2xl font-semibold font-headline mb-4">What you will learn</h2>
                            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 list-none">
                                {course.whatYouWillLearn.map((point, i) => (
                                    <li key={i} className="flex items-start gap-3">
                                        <CheckCircle className="h-5 w-5 text-accent mt-1 shrink-0" />
                                        <span>{point}</span>
                                    </li>
                                ))}
                            </ul>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardContent className="p-6">
                            <h2 className="text-2xl font-semibold font-headline mb-4">Requirements</h2>
                             <ul className="space-y-2">
                                {course.requirements.map((req, i) => (
                                    <li key={i} className="flex items-start gap-3">
                                        <Book className="h-5 w-5 text-accent mt-1 shrink-0" />
                                        <span>{req}</span>
                                    </li>
                                ))}
                            </ul>
                        </CardContent>
                    </Card>
                </div>

                <div className="md:col-span-1 space-y-6">
                    <Card className="sticky top-24">
                        <CardContent className="p-6">
                            <h2 className="text-2xl font-semibold font-headline mb-4">Course Content</h2>
                            <ul className="space-y-2">
                                {course.lessons.map((lesson, index) => (
                                    <li key={lesson.id}>
                                        <Link href={isEnrolled ? `/courses/${course.id}/lessons/${lesson.id}` : '#'} className={cn("block p-4 rounded-lg transition-colors", isEnrolled ? "hover:bg-muted" : "cursor-not-allowed")}>
                                            <div className="flex items-center justify-between">
                                                <div className="flex items-center gap-3">
                                                    {isEnrolled ? <PlayCircle className="h-5 w-5 text-accent" /> : <Lock className="h-5 w-5 text-muted-foreground" />}
                                                    <span className={cn("font-medium", !isEnrolled && "text-muted-foreground")}>{lesson.title}</span>
                                                </div>
                                            </div>
                                        </Link>
                                    </li>
                                ))}
                                {course.lessons.length === 0 && <p className="text-muted-foreground p-4">Lessons coming soon!</p>}
                            </ul>
                             <Button disabled={isEnrolled} className="w-full mt-6 bg-accent text-accent-foreground hover:bg-accent/90">
                               {isEnrolled ? 'Enrolled' : 'Enroll Now'}
                            </Button>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}
