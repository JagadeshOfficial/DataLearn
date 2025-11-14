"use client";

import Link from 'next/link';
import { BrainCircuit } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { user } from '@/lib/data';

export function Header() {
  const pathname = usePathname();
  const isAuthPage = pathname.startsWith('/login') || pathname === '/signup';
   if (pathname.startsWith('/courses/')) {
    const segments = pathname.split('/');
    if (segments.includes('lessons') || segments.includes('quizzes') || segments.includes('assignments')) {
      return null;
    }
  }

  if (isAuthPage) return null;

  // Mocked for demonstration. In a real app, this would come from a session/context.
  const isAuthenticated = false; // Set to false to show login options, true to show dashboard links
  // This would also come from the user's session data
  const userRole = 'student'; // Can be 'student', 'instructor', or 'admin'


  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <Link href="/" className="mr-6 flex items-center space-x-2">
          <BrainCircuit className="h-6 w-6 text-accent" />
          <span className="font-bold font-headline text-xl">DataLearn</span>
        </Link>
        {isAuthenticated && (
            <nav className="hidden md:flex items-center space-x-6 text-sm font-medium">
                {userRole === 'student' && (
                  <>
                    <Link href="/dashboard" className={cn("transition-colors hover:text-accent", pathname === "/dashboard" ? "text-accent" : "text-foreground/60")}>Dashboard</Link>
                    <Link href="/courses" className={cn("transition-colors hover:text-accent", pathname.startsWith("/courses") ? "text-accent" : "text-foreground/60")}>Courses</Link>
                  </>
                )}
                {userRole === 'instructor' && (
                    <Link href="/instructor/dashboard" className={cn("transition-colors hover:text-accent", pathname.startsWith("/instructor") ? "text-accent" : "text-foreground/60")}>Instructor</Link>
                )}
                {userRole === 'admin' && (
                    <Link href="/admin/dashboard" className={cn("transition-colors hover:text-accent", pathname.startsWith("/admin") ? "text-accent" : "text-foreground/60")}>Admin</Link>
                )}
            </nav>
        )}
        <div className="flex flex-1 items-center justify-end space-x-4">
          {isAuthenticated ? (
             <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-8 w-8 rounded-full">
                  <Avatar className="h-9 w-9">
                    <AvatarImage src={user.profilePicture.imageUrl} alt={user.name} data-ai-hint={user.profilePicture.imageHint} />
                    <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56" align="end" forceMount>
                <DropdownMenuLabel className="font-normal">
                  <div className="flex flex-col space-y-1">
                    <p className="text-sm font-medium leading-none">{user.name}</p>
                    <p className="text-xs leading-none text-muted-foreground">
                      {user.email}
                    </p>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link href="/profile">Profile</Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link href="/">Log out</Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost">Sign In</Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem asChild>
                    <Link href="/login/student">Sign in as Student</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/login/instructor">Sign in as Instructor</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/login/admin">Sign in as Admin</Link>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>

              <Button asChild className="bg-accent text-accent-foreground hover:bg-accent/90">
                <Link href="/signup">Sign Up</Link>
              </Button>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
