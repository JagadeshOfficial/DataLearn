import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { CheckCircle, BookOpen, Award } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function Home() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-background');

  const features = [
    {
      icon: <BookOpen className="h-10 w-10 text-accent" />,
      title: '100% Data Science Focused',
      description: 'Our curriculum is specifically designed to build a strong foundation in data science.',
    },
    {
      icon: <CheckCircle className="h-10 w-10 text-accent" />,
      title: 'Interactive Video Lessons',
      description: 'Engage with high-quality video content and interactive exercises to master concepts.',
    },
    {
      icon: <Award className="h-10 w-10 text-accent" />,
      title: 'Certificates of Completion',
      description: 'Earn a certificate for each course you complete to showcase on your profile.',
    },
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="relative bg-primary/10 py-20 md:py-32">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            fill
            className="object-cover opacity-10"
            data-ai-hint={heroImage.imageHint}
            priority
          />
        )}
        <div className="container mx-auto px-4 text-center relative">
          <h1 className="font-headline text-4xl font-bold md:text-6xl text-foreground">
            Unlock the Power of Data
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-foreground/80">
            DataLearn provides a comprehensive, hands-on learning experience to master data science. Start your journey today.
          </p>
          <Button asChild size="lg" className="mt-8 bg-accent text-accent-foreground hover:bg-accent/90">
            <Link href="/courses">Explore Courses</Link>
          </Button>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="text-center font-headline text-3xl font-bold md:text-4xl text-foreground">
            Why Choose DataLearn?
          </h2>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {features.map((feature, index) => (
              <Card key={index} className="text-center border-border/50 shadow-lg hover:shadow-xl transition-shadow duration-300">
                <CardHeader>
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-accent/10">
                    {feature.icon}
                  </div>
                  <CardTitle className="font-headline mt-4">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-foreground/70">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
