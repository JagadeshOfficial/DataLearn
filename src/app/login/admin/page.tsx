'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { BrainCircuit } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function AdminLoginPage() {
    const router = useRouter();

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        // Mock login logic
        router.push('/admin/dashboard');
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
                        <CardTitle className="font-headline text-2xl">Admin Login</CardTitle>
                        <CardDescription>Access the platform's control center.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleLogin} className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="email">Email</Label>
                                <Input id="email" type="email" placeholder="admin@example.com" required />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="password">Password</Label>
                                <Input id="password" type="password" required />
                            </div>
                            <Button type="submit" className="w-full bg-primary text-primary-foreground hover:bg-primary/90">Login to Dashboard</Button>
                        </form>
                    </CardContent>
                     <CardFooter className="justify-center">
                       <p className="text-sm text-foreground/70">
                           This login is for authorized personnel only.
                        </p>
                    </CardFooter>
                </Card>
            </div>
        </div>
    );
}
