
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { CheckCircle, BookOpen, Award, TrendingUp, Star } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { courses } from '@/lib/data';
import { CourseCard } from '@/components/course-card';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

export default function Home() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-background');
  const featuredCourses = courses.slice(0, 4);

  const features = [
    {
      icon: <BookOpen className="h-10 w-10 text-accent" />,
      title: 'Expert-Led Curriculum',
      description: 'Dive deep into data science with courses designed and taught by industry experts with real-world experience.',
    },
    {
      icon: <TrendingUp className="h-10 w-10 text-accent" />,
      title: 'Hands-On Learning',
      description: 'Apply what you learn with real-world projects, interactive notebooks, and practical exercises that build your portfolio.',
    },
    {
      icon: <Award className="h-10 w-10 text-accent" />,
      title: 'Career-Focused Skills',
      description: 'Gain the in-demand skills needed for a top career in data science and earn certificates to showcase your expertise.',
    },
  ];

  const testimonials = [
      {
          name: "Sarah J.",
          role: "Data Analyst",
          quote: "The hands-on projects were invaluable. I was able to build a strong portfolio that helped me land my dream job!",
          avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop",
          hint: "female portrait"
      },
      {
          name: "Michael B.",
          role: "Machine Learning Engineer",
          quote: "DataLearn's curriculum is top-notch. The deep learning course was challenging but incredibly rewarding.",
          avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=400&h=400&fit=crop",
          hint: "male portrait"
      },
      {
          name: "Emily L.",
          role: "Student",
          quote: "As someone new to data science, the beginner courses were perfect. The instructors explain complex topics so clearly.",
          avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=400&fit=crop",
          hint: "student portrait"
      }
  ]

  return (
    <>
      {/* Hero Section */}
      <section className="relative bg-primary/10 py-20 md:py-32">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            fill
            className="object-cover opacity-20"
            data-ai-hint={heroImage.imageHint}
            priority
          />
        )}
        <div className="container mx-auto px-4 text-center relative">
          <h1 className="font-headline text-4xl font-bold md:text-6xl text-foreground">
            Master Data Science, Hands-On
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-foreground/80">
            Our platform provides a project-based curriculum to help you build a portfolio and launch your data science career.
          </p>
          <Button asChild size="lg" className="mt-8 bg-accent text-accent-foreground hover:bg-accent/90">
            <Link href="/courses">Explore All Courses</Link>
          </Button>
        </div>
      </section>
      
      {/* Featured Courses Section */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <h2 className="text-center font-headline text-3xl font-bold md:text-4xl text-foreground mb-12">
            Featured Courses
          </h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {featuredCourses.map((course) => (
                <CourseCard key={course.id} course={course} />
            ))}
          </div>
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
              <div key={index} className="text-center p-8 border border-transparent rounded-lg hover:bg-card hover:border-border/50 hover:shadow-lg transition-all duration-300">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-accent/10 mb-6">
                  {feature.icon}
                </div>
                <h3 className="font-headline text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-foreground/70">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 md:py-24 bg-muted/30">
          <div className="container mx-auto px-4">
              <h2 className="text-center font-headline text-3xl font-bold md:text-4xl text-foreground mb-12">
                  Trusted by Learners Worldwide
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {testimonials.map((testimonial, index) => (
                      <Card key={index} className="flex flex-col justify-between shadow-lg">
                          <CardContent className="p-6 space-y-4">
                              <div className="flex text-accent">
                                  <Star className="fill-current" />
                                  <Star className="fill-current" />
                                  <Star className="fill-current" />
                                  <Star className="fill-current" />
                                  <Star className="fill-current" />
                              </div>
                              <p className="text-foreground/80 italic">"{testimonial.quote}"</p>
                          </CardContent>
                          <div className="p-6 pt-0 flex items-center gap-4">
                              <Avatar>
                                  <AvatarImage src={testimonial.avatar} alt={testimonial.name} data-ai-hint={testimonial.hint} />
                                  <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                              </Avatar>
                              <div>
                                  <p className="font-semibold font-headline">{testimonial.name}</p>
                                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                              </div>
                          </div>
                      </Card>
                  ))}
              </div>
          </div>
      </section>
    </>
  );
}
