'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Skeleton } from '@/components/ui/skeleton';

// This page now acts as a router to the default student login page.
export default function LoginPage() {
    const router = useRouter();

    useEffect(() => {
        router.replace('/login/student');
    }, [router]);

    return (
        <div className="flex min-h-screen items-center justify-center bg-background p-4">
            <div className="w-full max-w-md space-y-8">
                <div className="space-y-4 text-center">
                    <Skeleton className="h-10 w-10 mx-auto rounded-full" />
                    <Skeleton className="h-8 w-48 mx-auto" />
                    <Skeleton className="h-6 w-64 mx-auto" />
                </div>
                 <div className="space-y-6">
                    <Skeleton className="h-12 w-full" />
                    <Skeleton className="h-12 w-full" />
                    <Skeleton className="h-12 w-full" />
                 </div>
            </div>
        </div>
    );
}
