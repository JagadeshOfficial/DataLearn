import { getCourseById, getLessonById } from '@/lib/data';
import { notFound } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Download, ChevronLeft, ChevronRight, BookOpen } from 'lucide-react';
import Link from 'next/link';
import { Progress } from '@/components/ui/progress';

export default function LessonPlayerPage({ params }: { params: { courseId: string; lessonId: string } }) {
    const course = getCourseById(params.courseId);
    if (!course) notFound();

    const lesson = getLessonById(course, params.lessonId);
    if (!lesson) notFound();

    const lessonIndex = course.lessons.findIndex(l => l.id === params.lessonId);
    const prevLesson = lessonIndex > 0 ? course.lessons[lessonIndex - 1] : null;
    const nextLesson = lessonIndex < course.lessons.length - 1 ? course.lessons[lessonIndex + 1] : null;
    
    const progress = ((lessonIndex + 1) / course.lessons.length) * 100;

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="mb-4">
                 <Link href={`/courses/${course.id}`} className="flex items-center text-sm text-muted-foreground hover:text-foreground">
                    <ChevronLeft className="h-4 w-4 mr-1" />
                    Back to {course.title}
                </Link>
            </div>
            <div className="grid lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-6">
                    {/* Video Player */}
                    <div className="aspect-video w-full bg-slate-900 rounded-lg overflow-hidden shadow-lg">
                        <video controls src={lesson.videoUrl} className="w-full h-full" poster={`https://picsum.photos/seed/${lesson.id}/1280/720`}></video>
                    </div>

                    {/* Lesson Details */}
                    <div>
                        <h1 className="text-3xl font-bold font-headline">{lesson.title}</h1>
                        <p className="text-muted-foreground mt-1">{lesson.description}</p>
                    </div>
                </div>

                <div className="lg:col-span-1 space-y-6">
                    {/* Progress & Navigation */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2"><BookOpen className="h-5 w-5" /> Course Progress</CardTitle>
                        </CardHeader>
                        <CardContent>
                             <Progress value={progress} className="mb-2 h-2" />
                             <p className="text-sm text-muted-foreground mb-4">
                                {lessonIndex + 1} of {course.lessons.length} lessons completed.
                            </p>
                            <div className="flex justify-between gap-2">
                                <Button asChild variant="outline" disabled={!prevLesson}>
                                    <Link href={prevLesson ? `/courses/${course.id}/lessons/${prevLesson.id}` : '#'}>
                                        <ChevronLeft className="h-4 w-4 mr-2" /> Prev
                                    </Link>
                                </Button>
                                <Button asChild disabled={!nextLesson} className="bg-accent text-accent-foreground hover:bg-accent/90">
                                    <Link href={nextLesson ? `/courses/${course.id}/lessons/${nextLesson.id}` : '#'}>
                                        Next <ChevronRight className="h-4 w-4 ml-2" />
                                    </Link>
                                </Button>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Notes & Resources */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Notes & Resources</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-4">
                                <div>
                                    <h3 className="font-semibold mb-2">My Notes</h3>
                                    <Textarea placeholder="Jot down your thoughts here..." rows={5} />
                                </div>
                                <div>
                                    <h3 className="font-semibold mb-2">Resources</h3>
                                    <ul className="space-y-2">
                                    {lesson.resources.map(resource => (
                                        <li key={resource.name}>
                                            <a href={resource.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-accent hover:underline">
                                                <Download className="h-4 w-4"/>
                                                {resource.name}
                                            </a>
                                        </li>
                                    ))}
                                    </ul>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}
