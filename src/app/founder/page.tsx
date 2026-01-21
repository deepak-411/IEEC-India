import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Target, Eye, Trophy } from 'lucide-react';

const problemPoints = [
  {
    title: 'Paper Leaks & Malpractice',
    description: "Frequent leaks in high-stakes government and university exams erode public trust and jeopardize the futures of millions.",
  },
  {
    title: 'Manual Errors & Bias',
    description: "Manual paper-setting is slow, susceptible to human error, and can reflect the cognitive biases of the paper-setters, leading to unfair assessments.",
  },
  {
    title: 'Security Vulnerabilities',
    description: "The entire chain of custody, from creation to printing and distribution, is fraught with security risks that are difficult to manage.",
  },
];

export default function AboutUsPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-muted/30 py-12 md:py-20">
             <div className="container mx-auto px-4 text-center">
                <h1 className="text-4xl font-bold font-headline text-primary">About the Indian Education Examination Cell</h1>
                <p className="mt-4 max-w-3xl mx-auto text-lg text-muted-foreground">
                    The Indian Education Examination Cell (IEEC) was founded with a singular, critical mission: to eliminate the vulnerabilities that plague India's examination systems through a technologically fortified framework.
                </p>
             </div>
        </section>

        {/* The Problem Section */}
        <section className="py-12 md:py-20">
             <div className="container mx-auto px-4">
                <div className="text-center mb-12 max-w-3xl mx-auto">
                     <h2 className="text-3xl md:text-4xl font-bold font-headline">The Challenge: A System Under Threat</h2>
                     <p className="text-muted-foreground mt-4 leading-relaxed">
                        The integrity of our educational and government institutions is jeopardized by a system vulnerable to leaks, malpractice, and human error. These failures not only compromise assessments but also the futures of deserving students.
                     </p>
                </div>
                <div className="grid md:grid-cols-3 gap-8">
                    {problemPoints.map((item, index) => (
                        <Card key={index} className="text-center bg-background border-destructive/20 hover:shadow-lg transition-shadow duration-300">
                            <CardHeader>
                                <CardTitle className="font-headline text-xl text-destructive">{item.title}</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-sm text-muted-foreground">{item.description}</p>
                            </CardContent>
                        </Card>
                    ))}
                </div>
             </div>
        </section>

        {/* A Framework for Trust and Excellence Section */}
        <section className="bg-muted/30 py-12 md:py-20">
            <div className="container mx-auto px-4 max-w-4xl">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold font-headline">A Framework for Trust and Excellence</h2>
                    <p className="text-muted-foreground mt-4 leading-relaxed">
                        The Indian Education Exam Cell (IEEC) provides an end-to-end ecosystem designed to eliminate vulnerabilities and automate the examination lifecycle with unparalleled privacy, efficiency, and integrity.
                    </p>
                </div>
                
                <Accordion type="single" collapsible className="w-full" defaultValue="item-3">
                    <AccordionItem value="item-1">
                        <AccordionTrigger className="text-left hover:no-underline">
                            <div className="flex items-center gap-4">
                                <Target className="w-6 h-6 text-primary flex-shrink-0" />
                                <span className="text-lg font-semibold">Our Aim: To Eradicate Examination Malpractice</span>
                            </div>
                        </AccordionTrigger>
                        <AccordionContent>
                            <p className="pl-10 text-muted-foreground">
                                Our aim is to build a secure, transparent, and efficient examination system that restores faith in academic and government assessments across India by eliminating malpractice and ensuring integrity at every stage.
                            </p>
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-2">
                        <AccordionTrigger className="text-left hover:no-underline">
                            <div className="flex items-center gap-4">
                                <Eye className="w-6 h-6 text-primary flex-shrink-0" />
                                <span className="text-lg font-semibold">Our Vision: A National Standard for Assessment</span>
                            </div>
                        </AccordionTrigger>
                        <AccordionContent>
                            <p className="pl-10 text-muted-foreground">
                                Our vision is to become the national standard for examination conduct. We believe every candidate's future should be determined by merit alone, free from systemic flaws, ensuring fair and equitable assessment for all.
                            </p>
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-3">
                        <AccordionTrigger className="text-left hover:no-underline">
                            <div className="flex items-center gap-4">
                                <Trophy className="w-6 h-6 text-primary flex-shrink-0" />
                                <span className="text-lg font-semibold">Our Mission: Revolutionizing Exam Creation & Delivery</span>
                            </div>
                        </AccordionTrigger>
                        <AccordionContent>
                            <p className="pl-10 text-muted-foreground">
                                Our mission is to empower educators and administrators by equipping them with an AI-driven platform that upholds the highest standards of academic integrity. We are committed to revolutionizing both the creation of examination content and its secure delivery, whether online or offline.
                            </p>
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>
            </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
