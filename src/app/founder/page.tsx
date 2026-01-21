import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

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

const foundationPoints = [
    {
        title: "Our Aim",
        description: "To develop a secure, transparent, and efficient examination system that restores faith in the integrity of academic and government assessments across India."
    },
    {
        title: "Our Mission",
        description: "To eliminate paper leaks, cheating, and manual errors by leveraging AI-powered question paper generation and a secure, end-to-end digital examination platform."
    },
    {
        title: "Our Vision",
        description: "To become the national standard for examination conduct, where every deserving candidate's future is determined by merit, not by systemic flaws."
    }
]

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

        {/* Mission, Vision Section */}
        <section className="bg-muted/30 py-12 md:py-20">
            <div className="container mx-auto px-4">
                 <div className="text-center mb-12">
                     <h2 className="text-3xl font-bold font-headline">Our Foundation</h2>
                 </div>
                 <div className="grid md:grid-cols-3 gap-8 text-center">
                     {foundationPoints.map((item, index) => (
                         <Card key={index}>
                            <CardHeader>
                                <CardTitle className="font-headline text-xl text-primary/80">{item.title}</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-muted-foreground">{item.description}</p>
                            </CardContent>
                         </Card>
                     ))}
                 </div>
            </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
