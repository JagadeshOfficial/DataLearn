"use client";

import Link from 'next/link';
import { BrainCircuit } from 'lucide-react';
import { usePathname } from 'next/navigation';

export function Footer() {
  const pathname = usePathname();
  const isAuthPage = pathname.startsWith('/login') || pathname === '/signup';
  if (pathname.startsWith('/courses/')) {
    const segments = pathname.split('/');
    if (segments.includes('lessons') || segments.includes('quizzes') || segments.includes('assignments')) {
      return null;
    }
  }

  if (isAuthPage) return null;

  return (
    <footer className="border-t bg-background mt-auto">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          <div className="flex items-center space-x-2">
            <BrainCircuit className="h-6 w-6 text-accent" />
            <span className="font-bold font-headline text-xl">DataLearn</span>
          </div>
          <p className="text-sm text-foreground/60">
            © {new Date().getFullYear()} DataLearn. All rights reserved.
          </p>
          <nav className="flex gap-4">
            <Link href="/about" className="text-sm hover:text-accent transition-colors">About</Link>
            <Link href="/contact" className="text-sm hover:text-accent transition-colors">Contact</Link>
            <Link href="#" className="text-sm hover:text-accent transition-colors">Privacy</Link>
            <Link href="#" className="text-sm hover:text-accent transition-colors">Terms</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
