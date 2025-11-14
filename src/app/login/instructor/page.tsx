'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { BrainCircuit } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function InstructorLoginPage() {
    const router = useRouter();

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        // Mock login logic
        router.push('/instructor/dashboard');
    }

    return (
        <div className="flex min-h-screen items-center justify-center bg-background p-4">
            <div className="w-full max-w-md">
                <Card className="shadow-2xl">
                    <CardHeader className="text-center">
                        <Link href="/" className="mx-auto flex w-fit items-center space-x-2 mb-4">
                            <BrainCircuit className="h-8 w-8 text-accent" />
                            <span className="font-bold font-headline text-2xl">DataLearn</span>
                        </Link>
                        <CardTitle className="font-headline text-2xl">Instructor Login</CardTitle>
                        <CardDescription>Enter your credentials to manage your courses.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleLogin} className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="email">Email</Label>
                                <Input id="email" type="email" placeholder="instructor@example.com" required />
                            </div>
                            <div className="space-y-2">
                                <div className="flex items-center justify-between">
                                    <Label htmlFor="password">Password</Label>
                                    <Link href="#" className="text-sm text-accent hover:underline">
                                        Forgot password?
                                    </Link>
                                </div>
                                <Input id="password" type="password" required />
                            </div>
                            <Button type="submit" className="w-full bg-accent text-accent-foreground hover:bg-accent/90">Login to Dashboard</Button>
                        </form>
                    </CardContent>
                    <CardFooter className="justify-center">
                       <p className="text-sm text-foreground/70">
                           Not an instructor?{' '}
                            <Link href="/login/student" className="text-accent hover:underline font-medium">
                                Login as a student
                            </Link>
                        </p>
                    </CardFooter>
                </Card>
            </div>
        </div>
    );
}
