import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Mail, Phone, MapPin } from "lucide-react";

export default function ContactPage() {
    return (
        <div className="container mx-auto px-4 py-12">
            <div className="text-center mb-12">
                <h1 className="text-4xl font-bold font-headline">Get in Touch</h1>
                <p className="mt-3 max-w-2xl mx-auto text-lg text-muted-foreground">
                    Have a question or feedback? We'd love to hear from you.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                {/* Contact Form */}
                <Card className="shadow-lg">
                    <CardHeader>
                        <CardTitle className="font-headline text-2xl">Send us a Message</CardTitle>
                        <CardDescription>Fill out the form below and we'll get back to you shortly.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form className="space-y-6">
                            <div className="space-y-2">
                                <Label htmlFor="name">Your Name</Label>
                                <Input id="name" placeholder="John Doe" />
                            </div>
                             <div className="space-y-2">
                                <Label htmlFor="email">Your Email</Label>
                                <Input id="email" type="email" placeholder="john@example.com" />
                            </div>
                             <div className="space-y-2">
                                <Label htmlFor="message">Your Message</Label>
                                <Textarea id="message" placeholder="How can we help?" rows={5} />
                            </div>
                            <Button type="submit" className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
                                Send Message
                            </Button>
                        </form>
                    </CardContent>
                </Card>

                {/* Contact Info */}
                <div className="space-y-6">
                    <h2 className="text-2xl font-bold font-headline">Contact Information</h2>
                    <p className="text-muted-foreground">
                        You can also reach us directly through the following channels.
                    </p>
                    <div className="space-y-4">
                        <div className="flex items-start gap-4">
                            <div className="flex-shrink-0 w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center">
                                <Mail className="h-6 w-6 text-accent" />
                            </div>
                            <div>
                                <h3 className="text-lg font-semibold">Email</h3>
                                <p className="text-muted-foreground">General Inquiries: <a href="mailto:support@datalearn.com" className="text-accent hover:underline">support@datalearn.com</a></p>
                                <p className="text-muted-foreground">Partnerships: <a href="mailto:partners@datalearn.com" className="text-accent hover:underline">partners@datalearn.com</a></p>
                            </div>
                        </div>
                         <div className="flex items-start gap-4">
                            <div className="flex-shrink-0 w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center">
                                <Phone className="h-6 w-6 text-accent" />
                            </div>
                            <div>
                                <h3 className="text-lg font-semibold">Phone</h3>
                                <p className="text-muted-foreground">(123) 456-7890</p>
                                <p className="text-xs text-muted-foreground">Mon-Fri, 9am - 5pm EST</p>
                            </div>
                        </div>
                         <div className="flex items-start gap-4">
                            <div className="flex-shrink-0 w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center">
                                <MapPin className="h-6 w-6 text-accent" />
                            </div>
                            <div>
                                <h3 className="text-lg font-semibold">Office</h3>
                                <p className="text-muted-foreground">123 Data Drive, Science City, 12345</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
