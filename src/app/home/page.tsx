import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { HeroCarousel } from '@/app/hero-carousel';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { ShieldCheck, Zap, BrainCircuit, Users, FileCheck2 } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

const solutionPoints = [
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

const principles = [
    {
      icon: <Users className="w-8 h-8 text-primary" />,
      title: "For All Institutions",
      description: "Catering to Schools (K-12), Universities (UG/PG), and Government Bodies for all academic and competitive examination needs."
    },
    {
      icon: <BrainCircuit className="w-8 h-8 text-primary" />,
      title: "Cognitive Balance with Bloom's Taxonomy",
      description: "Our AI is grounded in proven pedagogy, ensuring a balanced mix of questions that test a full spectrum of cognitive skills—from recall to creation."
    },
    {
      icon: <FileCheck2 className="w-8 h-8 text-primary" />,
      title: "Standardized & Compliant Formatting",
      description: "Automatically generate papers in government-approved formats (e.g., CBSE, NTA), ensuring full compliance and a professional, consistent layout."
    }
];


export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-1">
        {/* Carousel Section */}
        <section className="py-12 md:py-16 bg-muted/30">
             <div className="container mx-auto px-4">
                <HeroCarousel />
             </div>
        </section>

        {/* The Solution Section */}
        <section id="offerings" className="py-12 md:py-20">
             <div className="container mx-auto px-4">
                <div className="text-center mb-12">
                     <h2 className="text-3xl font-bold font-headline">Our Solution: The IEEC Platform</h2>
                     <p className="text-muted-foreground mt-2 max-w-3xl mx-auto">IEEC is a comprehensive, AI-driven examination platform designed for the digital age, providing end-to-end integrity for both online and offline assessments.</p>
                </div>
                <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                    {solutionPoints.map((item, index) => (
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

        {/* Core Principles */}
        <section className="bg-muted/30 py-12 md:py-20">
             <div className="container mx-auto px-4">
                <div className="text-center mb-12 max-w-3xl mx-auto">
                     <h2 className="text-3xl md:text-4xl font-bold font-headline">Core Principles: The Philosophy of Our Technology</h2>
                      <p className="text-muted-foreground mt-4 leading-relaxed">
                        Our platform is built on a foundation of proven pedagogical and technological principles to guarantee that every exam is a valid, reliable, and fair measure of knowledge.
                     </p>
                </div>
                <div className="grid md:grid-cols-3 gap-8">
                    {principles.map((item, index) => (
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

        {/* CTA Section */}
        <section className="py-12 md:py-20">
            <div className="container mx-auto px-4 text-center">
                <h2 className="text-3xl font-bold font-headline">Ready to Secure Your Examinations?</h2>
                <p className="mt-4 max-w-2xl mx-auto text-muted-foreground">
                    Join the growing number of institutions safeguarding their integrity with the IEEC platform. Register your organization today or log in to access your dashboard.
                </p>
                <div className="mt-8 flex justify-center gap-4">
                    <Button asChild size="lg">
                        <Link href="/register">Register Organization</Link>
                    </Button>
                    <Button asChild size="lg" variant="secondary">
                        <Link href="/login">Login</Link>
                    </Button>
                </div>
            </div>
        </section>

      </main>
      <Footer />
    </div>
  );
}
