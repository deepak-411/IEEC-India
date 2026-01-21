import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { HeroCarousel } from './hero-carousel';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { ShieldCheck, Zap, Users, BrainCircuit, FileCheck2 } from 'lucide-react';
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
        icon: <ShieldCheck className="w-10 h-10 text-primary" />,
        title: "Secure Online Examination Portal",
        description: "Conduct fully proctored online exams with features like full-screen enforcement, auto-submission on tab switching, and advanced monitoring to prevent cheating. The CECO retains full authority to schedule and manage exams.",
    },
    {
        icon: <Zap className="w-10 h-10 text-primary" />,
        title: "AI-Powered Offline Paper Generation",
        description: "Instantly generate up to 10 unique, non-repeating sets of question papers for your offline exam requirements. Our AI ensures cognitive balance, syllabus adherence, and a professional, government-grade format every time.",
    }
];

const crisisItems = [
    {
      icon: <Users className="w-8 h-8 text-primary" />,
      title: "For All Institutions",
      description: "Catering to Schools (K-12), Universities (UG/PG), and Government Bodies for all academic and competitive examination needs."
    },
    {
      icon: <BrainCircuit className="w-8 h-8 text-primary" />,
      title: "Cognitive Balance",
      description: "Our AI is grounded in Bloom's Taxonomy, ensuring a balanced mix of questions that test memory, application, and critical thinking."
    },
    {
      icon: <FileCheck2 className="w-8 h-8 text-primary" />,
      title: "Standardized Formatting",
      description: "Automatically generate papers in government-approved formats (e.g., CBSE, NTA), ensuring full compliance and a professional layout."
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
                        Indian Education Examination Cell
                    </h1>
                    <p className="text-lg text-muted-foreground">
                        A government-grade framework to securely generate and conduct examinations, eliminating paper leaks and ensuring fair, standardized assessments for all.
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
        
        {/* Crisis Section */}
        <section id="problem" className="bg-muted/30 py-12 md:py-20">
             <div className="container mx-auto px-4">
                <div className="text-center mb-12 max-w-3xl mx-auto">
                     <h2 className="text-3xl md:text-4xl font-bold font-headline">The Crisis in Examination Integrity</h2>
                     <p className="text-muted-foreground mt-4 leading-relaxed">
                        In today's high-stakes environment, creating secure and fair question papers is a monumental challenge. News of paper leaks from government exams—like State PSCs, UPPSC, BPSC, NEET, and NET JRF—has become distressingly common, eroding trust and jeopardizing futures. Manual processes are slow, prone to error, and create unacceptable security risks.
                     </p>
                </div>
                <div className="grid md:grid-cols-3 gap-8">
                    {crisisItems.map((item, index) => (
                        <Card key={index} className="text-center bg-background hover:shadow-xl transition-shadow duration-300">
                            <CardContent className="pt-8">
                                <div className="flex justify-center mb-6">
                                    <div className="bg-primary/10 p-4 rounded-full">
                                        {item.icon}
                                    </div>
                                </div>
                                <h3 className="text-xl font-semibold font-headline mb-2">{item.title}</h3>
                                <p className="text-sm text-muted-foreground">{item.description}</p>
                            </CardContent>
                        </Card>
                    ))}
                </div>
             </div>
        </section>

        {/* Offerings Section */}
        <section id="offerings" className="bg-background py-12 md:py-20">
             <div className="container mx-auto px-4">
                <div className="text-center mb-12">
                     <h2 className="text-3xl font-bold font-headline">What We Offer</h2>
                     <p className="text-muted-foreground mt-2">Two solutions, one mission: Total examination integrity.</p>
                </div>
                <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                    {offerings.map((item, index) => (
                        <Card key={index}>
                            <CardHeader className="items-center text-center">
                                <div className="bg-primary/10 p-4 rounded-full">
                                    {item.icon}
                                </div>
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
        <section className="bg-muted/30 py-12 md:py-20">
          <div className="container mx-auto px-4">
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
          </div>
        </section>

      </main>
      <Footer />
    </div>
  );
}
