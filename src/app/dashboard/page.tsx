import { RecommendationForm } from '@/components/recommendation-form';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { courses, user } from '@/lib/data';
import Link from 'next/link';

export default function DashboardPage() {
    const inProgressCourses = user.inProgressCourses.map(id => courses.find(c => c.id === id)).filter(Boolean);
    const completedCourses = user.completedCourses.map(id => courses.find(c => c.id === id)).filter(Boolean);

    return (
        <div className="container mx-auto px-4 py-8 space-y-8">
            <div>
                <h1 className="text-3xl font-bold font-headline">Welcome back, {user.name.split(' ')[0]}!</h1>
                <p className="text-muted-foreground">Continue your learning journey and explore new skills.</p>
            </div>

            {/* In Progress Courses */}
            <section>
                <h2 className="text-2xl font-semibold font-headline mb-4">In Progress</h2>
                {inProgressCourses.length > 0 ? (
                    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                        {inProgressCourses.map(course => (
                            <Card key={course!.id}>
                                <CardHeader>
                                    <CardTitle className="truncate">{course!.title}</CardTitle>
                                    <CardDescription>{course!.instructor.name}</CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <Progress value={33} className="mb-4 h-2" />
                                    <p className="text-sm text-muted-foreground mb-4">33% complete</p>
                                    <Button asChild className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
                                        <Link href={`/courses/${course!.id}`}>Continue</Link>
                                    </Button>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                ) : (
                    <p className="text-muted-foreground">You have no courses in progress.</p>
                )}
            </section>
            
            {/* AI Recommendations */}
            <section>
                <RecommendationForm />
            </section>

            {/* Completed Courses */}
            <section>
                <h2 className="text-2xl font-semibold font-headline mb-4">Completed</h2>
                {completedCourses.length > 0 ? (
                    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                        {completedCourses.map(course => (
                           <Card key={course!.id}>
                               <CardHeader>
                                   <CardTitle className="truncate">{course!.title}</CardTitle>
                                   <CardDescription>{course!.instructor.name}</CardDescription>
                               </CardHeader>
                               <CardContent>
                                   <Button asChild variant="outline" className="w-full">
                                       <Link href={`/courses/${course!.id}`}>Review Course</Link>
                                   </Button>
                               </CardContent>
                           </Card>
                        ))}
                    </div>
                ) : (
                     <p className="text-muted-foreground">You haven't completed any courses yet.</p>
                )}
            </section>
        </div>
    );
}
