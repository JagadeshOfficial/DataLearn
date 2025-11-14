import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BrainCircuit, Target, Users } from "lucide-react";
import Image from "next/image";

export default function AboutPage() {
    const teamMembers = [
        { name: "Jane Doe", role: "Lead Instructor & Curriculum Designer", image: "https://images.unsplash.com/photo-1568602471122-7832951cc4c5?w=400&h=400&fit=crop", hint: "female instructor portrait" },
        { name: "John Smith", role: "Machine Learning Expert", image: "https://images.unsplash.com/photo-1602133187081-4874fdbd555c?w=400&h=400&fit=crop", hint: "male instructor portrait" },
        { name: "Alex Ray", role: "Platform Developer", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop", hint: "developer portrait" },
    ];
    
    return (
        <div className="container mx-auto px-4 py-12 space-y-16">
            {/* Mission Section */}
            <section className="text-center">
                 <BrainCircuit className="h-16 w-16 text-accent mx-auto mb-4" />
                <h1 className="text-4xl font-bold font-headline">About DataLearn</h1>
                <p className="mt-4 max-w-3xl mx-auto text-lg text-muted-foreground">
                    Our mission is to democratize data science education by providing accessible, high-quality, and project-based learning experiences for everyone.
                </p>
            </section>

            {/* Our Story Section */}
             <Card className="shadow-lg">
                <CardHeader>
                    <CardTitle className="font-headline text-3xl flex items-center gap-3">
                        <Target className="h-8 w-8 text-accent" />
                        Our Story
                    </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 text-foreground/80">
                    <p>
                        DataLearn was founded by a team of data scientists and educators who saw a gap between academic learning and real-world job requirements. Traditional education often focuses on theory, leaving students unprepared for the practical challenges of a data science career.
                    </p>
                    <p>
                        We set out to create a platform that bridges this gap. Our curriculum is built around hands-on projects that mirror the work data scientists do every day. By learning through doing, our students build a strong portfolio and the confidence to tackle complex problems. We believe that this practical approach is the key to unlocking a successful career in the ever-evolving field of data science.
                    </p>
                </CardContent>
            </Card>

            {/* Team Section */}
            <section>
                 <h2 className="text-3xl font-bold font-headline text-center mb-10 flex items-center justify-center gap-3">
                    <Users className="h-8 w-8 text-accent"/>
                    Meet the Team
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {teamMembers.map(member => (
                        <Card key={member.name} className="text-center">
                             <CardContent className="p-6">
                                <Image
                                    src={member.image}
                                    alt={member.name}
                                    width={120}
                                    height={120}
                                    className="rounded-full mx-auto mb-4"
                                    data-ai-hint={member.hint}
                                />
                                <h3 className="text-xl font-semibold font-headline">{member.name}</h3>
                                <p className="text-accent">{member.role}</p>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </section>
        </div>
    );
}
