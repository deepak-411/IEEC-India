import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { HeroCarousel } from './hero-carousel';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { CheckCircle2, ShieldCheck, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

const frameworkItems = [
  {
    value: "aim",
    title: "Our Aim: Eliminate Examination Vulnerabilities",
    content: "To combat the critical issues of exam paper leaks and malpractice that undermine the integrity of India's educational and competitive assessment systems. We provide a technologically fortified environment to ensure fairness and trust."
  },
  {
    value: "vision",
    title: "Our Vision: A Secure & Standardized Examination Ecosystem",
    content: "We envision a future where every examination, from local schools to national-level government tests, is conducted with the highest standards of security, transparency, and cognitive balance, free from manual errors and external threats."
  },
  {
    value: "mission",
    title: "Our Mission: Instant, Intelligent & Incorruptible Assessments",
    content: "To leverage cutting-edge AI to instantly generate multiple, unique sets of high-quality question papers based on Bloom's Taxonomy. Our mission is to provide a reliable, automated, and tamper-proof solution for both online and offline examinations."
  }
];

const offerings = [
    {
        icon: <ShieldCheck className="w-12 h-12 text-primary" />,
        title: "Secure Online Examination Portal",
        description: "Conduct fully proctored online exams with features like full-screen enforcement, auto-submission on tab switching, and advanced monitoring to prevent cheating. The CECO retains full authority to schedule and manage exams.",
    },
    {
        icon: <Zap className="w-12 h-12 text-primary" />,
        title: "AI-Powered Offline Paper Generation",
        description: "Instantly generate up to 10 unique, non-repeating sets of question papers for your offline exam requirements. Our AI ensures cognitive balance, syllabus adherence, and a professional, government-grade format every time.",
    }
];

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-1">
        
        {/* Hero Section */}
        <section className="container mx-auto px-4 py-12 md:py-20">
            <div className="grid md:grid-cols-2 gap-8 items-center">
                <div className="space-y-4">
                    <h1 className="text-4xl md:text-5xl font-bold font-headline leading-tight">
                        A New Era of Examination Integrity
                    </h1>
                    <p className="text-lg text-muted-foreground">
                        ExamZenith provides a government-grade framework to securely generate and conduct examinations, eliminating paper leaks and ensuring fair, standardized assessments for all.
                    </p>
                    <div className="flex gap-4">
                         <Button asChild size="lg">
                            <Link href="/register">Get Started</Link>
                         </Button>
                         <Button asChild size="lg" variant="outline">
                            <Link href="/founder">Learn More</Link>
                         </Button>
                    </div>
                </div>
                <div>
                    <HeroCarousel />
                </div>
            </div>
        </section>

        {/* Offerings Section */}
        <section className="bg-muted/30 py-12 md:py-20">
             <div className="container mx-auto px-4">
                <div className="text-center mb-12">
                     <h2 className="text-3xl font-bold font-headline">What We Offer</h2>
                     <p className="text-muted-foreground mt-2">Two solutions, one mission: Total examination integrity.</p>
                </div>
                <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                    {offerings.map((item, index) => (
                        <Card key={index}>
                            <CardHeader className="items-center text-center">
                                {item.icon}
                                <CardTitle className="font-headline mt-4">{item.title}</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-center text-muted-foreground">{item.description}</p>
                            </CardContent>
                        </Card>
                    ))}
                </div>
             </div>
        </section>

        {/* Framework Section */}
        <section className="container mx-auto px-4 py-12 md:py-20">
            <div className="text-center mb-12">
                <h2 className="text-3xl font-bold font-headline">Our Framework</h2>
                <p className="text-muted-foreground mt-2">The principles driving our technology.</p>
            </div>
            <div className="max-w-3xl mx-auto">
              <Accordion type="single" collapsible defaultValue="aim" className="w-full">
                {frameworkItems.map(item => (
                  <AccordionItem value={item.value} key={item.value}>
                    <AccordionTrigger className="text-lg font-semibold font-headline">{item.title}</AccordionTrigger>
                    <AccordionContent className="text-muted-foreground text-base">
                      {item.content}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
        </section>

      </main>
      <Footer />
    </div>
  );
}
