'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { BrainCircuit } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function SignupPage() {
    const router = useRouter();

    const handleSignup = (e: React.FormEvent) => {
        e.preventDefault();
        // Mock signup logic
        router.push('/login');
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
                        <CardTitle className="font-headline text-2xl">Create an Account</CardTitle>
                        <CardDescription>Start your data science journey today.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleSignup} className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="name">Name</Label>
                                <Input id="name" type="text" placeholder="Alex Ray" required />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="email">Email</Label>
                                <Input id="email" type="email" placeholder="m@example.com" required />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="password">Password</Label>
                                <Input id="password" type="password" required />
                            </div>
                            <div className="flex items-center space-x-2">
                                <Checkbox id="terms" required/>
                                <Label htmlFor="terms" className="text-sm font-normal text-foreground/70">
                                    I agree to the{' '}
                                    <Link href="#" className="underline text-accent">
                                        Terms &amp; Conditions
                                    </Link>
                                </Label>
                            </div>
                            <Button type="submit" className="w-full bg-accent text-accent-foreground hover:bg-accent/90">Sign Up</Button>
                        </form>
                    </CardContent>
                    <CardFooter className="justify-center">
                        <p className="text-sm text-foreground/70">
                            Already have an account?{' '}
                            <Link href="/login" className="text-accent hover:underline font-medium">
                                Login
                            </Link>
                        </p>
                    </CardFooter>
                </Card>
            </div>
        </div>
    );
}
