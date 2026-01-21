import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';

export default function AboutUsPage() {
  const founderImage = PlaceHolderImages.find(p => p.id === 'founder-photo');

  const sections = [
    {
      title: 'Our Mission: Fortifying Examination Integrity',
      content: "The Indian Education Examination Cell (IEEC) was founded with a singular, critical mission: to eliminate the vulnerabilities that plague India's examination systems. We are committed to providing a technologically fortified framework that restores trust, ensures fairness, and upholds the integrity of every academic and competitive assessment."
    },
    {
      title: 'The Challenge: A System Under Threat',
      content: "In today's high-stakes environment, news of paper leaks, malpractice, and manual errors has become distressingly common. These failures not only jeopardize the futures of millions of students but also erode public trust in our educational and government institutions. Manual paper-setting is slow, prone to cognitive bias, and creates unacceptable security risks, demanding an immediate and intelligent technological intervention."
    },
    {
      title: 'Our Solution: The IEEC Platform',
      content: "IEEC is a comprehensive, AI-driven examination platform designed for the digital age. Our software provides two core solutions: an AI-Powered Offline Paper Generator that instantly creates multiple, unique, and non-repeating question paper sets in official government formats; and a Secure Online Examination Portal for conducting fully proctored, cheat-proof online tests. The entire system is managed and controlled by the Chief Exam Cell Officer (CECO) to ensure centralized authority and quality."
    },
    {
        title: 'Core Principles: The Philosophy of Our Technology',
        content: "Our platform is built on a foundation of proven pedagogical and technological principles. We leverage AI grounded in Bloom's Taxonomy to ensure every question paper has a balanced cognitive load, testing everything from recall to creation. Our system automates syllabus mapping, enforces standardized formatting, and guarantees that every exam is a valid, reliable, and fair measure of knowledge."
    },
    {
      title: 'About the Founder',
      content: "IEEC was founded by Deepak Kumar, a Software Engineer and Examination Systems Specialist. His vision was to create a solution that replaces outdated manual processes with an immediate, reliable, and incorruptible system. As the Chief Exam Cell Officer (CECO), he brings his expertise in software, AI, and high-security environments to oversee all operations, ensuring the platform meets the highest standards of confidentiality and quality assurance."
    }
  ];

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-1">
        <div className="container mx-auto max-w-5xl py-12 px-4">
          <Card className="overflow-hidden">
            <div className="md:flex">
              <div className="md:w-1/3 bg-muted/30 p-8 flex flex-col items-center justify-center">
                {founderImage && (
                  <Image
                    src={founderImage.imageUrl}
                    alt="Founder Deepak Kumar"
                    width={200}
                    height={200}
                    className="rounded-full object-cover border-4 border-primary/20 shadow-lg"
                    data-ai-hint={founderImage.imageHint}
                  />
                )}
                <h1 className="mt-4 text-2xl font-bold text-center font-headline">Deepak Kumar</h1>
                <p className="text-sm text-muted-foreground text-center">Founder & Chief Exam Cell Officer (CECO)</p>
                <Badge variant="outline" className="mt-2">IEEC, India</Badge>
              </div>
              <div className="md:w-2/3 p-8">
                 <div className="mb-8">
                    <h1 className="text-3xl font-bold font-headline text-primary">About the Indian Education Examination Cell</h1>
                </div>
                {sections.map((section, index) => (
                  <div key={index} className="mb-6">
                    <h2 className="text-xl font-semibold mb-2 font-headline text-primary">{section.title}</h2>
                    <p className="text-muted-foreground leading-relaxed">{section.content}</p>
                  </div>
                ))}
                 <div className="mb-6">
                    <h2 className="text-xl font-semibold mb-2 font-headline text-primary">Contact</h2>
                    <p className="text-muted-foreground leading-relaxed">For inquiries, please contact:<br/>Deepak Kumar<br/>Founder & Chief Exam Cell Officer<br/>Indian Education Exam Cell (IEEC), India</p>
                 </div>
              </div>
            </div>
          </Card>
        </div>
      </main>
      <Footer />
    </div>
  );
}
