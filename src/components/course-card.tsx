import Image from 'next/image';
import Link from 'next/link';
import type { Course } from '@/lib/data';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Clock } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { user } from '@/lib/data';

type CourseCardProps = {
    course: Course;
};

export function CourseCard({ course }: CourseCardProps) {
    const isEnrolled = user.inProgressCourses.includes(course.id) || user.completedCourses.includes(course.id);

    return (
        <Card className="flex flex-col overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 h-full">
            <CardHeader className="p-0 relative">
                <Link href={`/courses/${course.id}`} className="block">
                    <Image
                        src={course.thumbnail.imageUrl}
                        alt={course.thumbnail.description}
                        width={600}
                        height={400}
                        className="w-full h-48 object-cover"
                        data-ai-hint={course.thumbnail.imageHint}
                    />
                </Link>
            </CardHeader>
            <CardContent className="p-4 flex-grow">
                <Badge variant="secondary" className="mb-2 font-semibold">{course.level}</Badge>
                <CardTitle className="text-lg font-headline mb-2 leading-tight h-14">
                    <Link href={`/courses/${course.id}`} className="hover:text-accent">
                        {course.title}
                    </Link>
                </CardTitle>
                <div className="flex items-center text-sm text-muted-foreground gap-4">
                    <div className="flex items-center gap-1.5">
                        <Clock className="h-4 w-4" />
                        <span>{course.duration}</span>
                    </div>
                </div>
            </CardContent>
            <CardFooter className="p-4 pt-0 flex justify-between items-center">
                <div className="flex items-center gap-2">
                    <Avatar className="h-8 w-8">
                        <AvatarImage src={course.instructor.avatar.imageUrl} alt={course.instructor.name} data-ai-hint={course.instructor.avatar.imageHint} />
                        <AvatarFallback>{course.instructor.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <span className="text-sm font-medium">{course.instructor.name}</span>
                </div>
                <Button asChild size="sm" className="bg-accent text-accent-foreground hover:bg-accent/90">
                    <Link href={`/courses/${course.id}`}>{isEnrolled ? 'Continue' : 'View'}</Link>
                </Button>
            </CardFooter>
        </Card>
    );
}
