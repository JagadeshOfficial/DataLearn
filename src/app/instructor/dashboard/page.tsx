import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { courses, user } from '@/lib/data';
import Link from "next/link";
import { Book, Users, MessageSquare } from "lucide-react";

export default function InstructorDashboardPage() {
    // In a real app, this would be filtered by the logged-in instructor's ID
    const instructorCourses = courses.filter(c => c.instructor.name === user.name || c.instructor.name === 'Jane Doe');

    return (
        <div className="container mx-auto px-4 py-8 space-y-8">
            <div>
                <h1 className="text-3xl font-bold font-headline">Instructor Dashboard</h1>
                <p className="text-muted-foreground">Manage your courses, view student submissions, and engage with your learners.</p>
            </div>
            
             <div className="flex justify-end">
                <Button>Create New Course</Button>
            </div>

            <section>
                <h2 className="text-2xl font-semibold font-headline mb-4">My Courses</h2>
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {instructorCourses.map(course => (
                        <Card key={course.id}>
                            <CardHeader>
                                <CardTitle className="truncate">{course.title}</CardTitle>
                                <CardDescription>{course.level}</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="flex justify-between text-sm text-muted-foreground">
                                    <span className="flex items-center gap-1.5"><Users className="h-4 w-4" /> 2,453 Students</span>
                                    <span className="flex items-center gap-1.5"><MessageSquare className="h-4 w-4" /> 120 Reviews</span>
                                </div>
                                <Button asChild variant="outline" className="w-full">
                                    <Link href={`/instructor/courses/${course.id}/submissions`}>Manage Course</Link>
                                </Button>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </section>
        </div>
    );
}
