import { getCourseById } from '@/lib/data';
import { notFound } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';
import { ChevronLeft, File } from 'lucide-react';

const mockSubmissions = [
    { id: 'sub1', studentName: 'Charlie Brown', assignmentTitle: 'Final Project', submittedAt: '2024-07-28', status: 'Graded', grade: '95/100' },
    { id: 'sub2', studentName: 'Lucy van Pelt', assignmentTitle: 'Final Project', submittedAt: '2024-07-27', status: 'Pending', grade: '-' },
    { id: 'sub3', studentName: 'Linus van Pelt', assignmentTitle: 'Final Project', submittedAt: '2024-07-26', status: 'Graded', grade: '88/100' },
];

export default function SubmissionsPage({ params }: { params: { courseId: string } }) {
    const course = getCourseById(params.courseId);

    if (!course) {
        notFound();
    }

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="mb-4">
                 <Link href={`/instructor/dashboard`} className="flex items-center text-sm text-muted-foreground hover:text-foreground">
                    <ChevronLeft className="h-4 w-4 mr-1" />
                    Back to Dashboard
                </Link>
            </div>
            <Card>
                <CardHeader>
                    <CardTitle>Submissions for {course.title}</CardTitle>
                    <CardDescription>Review and grade student assignment submissions for this course.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Student</TableHead>
                                <TableHead>Assignment</TableHead>
                                <TableHead>Submitted At</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead>Grade</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {mockSubmissions.map(submission => (
                                <TableRow key={submission.id}>
                                    <TableCell className="font-medium">{submission.studentName}</TableCell>
                                    <TableCell>{submission.assignmentTitle}</TableCell>
                                    <TableCell>{submission.submittedAt}</TableCell>
                                    <TableCell>
                                        <Badge variant={submission.status === 'Graded' ? 'secondary' : 'default'} className={submission.status === 'Pending' ? 'bg-amber-500' : ''}>{submission.status}</Badge>
                                    </TableCell>
                                    <TableCell>{submission.grade}</TableCell>
                                    <TableCell className="text-right">
                                        <Button variant="outline" size="sm">
                                            <File className="h-4 w-4 mr-2" />
                                            View & Grade
                                        </Button>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    );
}
