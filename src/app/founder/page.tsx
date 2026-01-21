import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';

export default function FounderProfilePage() {
  const founderImage = PlaceHolderImages.find(p => p.id === 'founder-photo');

  const sections = [
    {
      title: 'Brief Professional Summary',
      content: 'Deepak Kumar is a Software Engineer and Examination Systems Specialist with over four years of professional and research experience in software development, artificial intelligence, and automated assessment systems. He is the Founder and Chief Exam Cell Officer of Indian Education Exam Cell (IEEC), India, an examination technology platform designed for structured, syllabus-based, and standardized question paper generation for academic and government examinations. His professional background combines technical expertise, experience in high-security environments, and direct exposure to national-level competitive examinations, making him suitably qualified to lead an examination-oriented technology organization.'
    },
    {
      title: 'Educational Qualifications',
      content: 'Bachelor of Technology (B.Tech) in Computer Science & Engineering from Maharishi Markandeshwar (Deemed to be University), Haryana.'
    },
    {
      title: 'Founder’s Role at IEEC',
      content: 'As Chief Exam Cell Officer, Deepak Kumar holds sole authorization for final question paper generation and supervises all registered organizations. He ensures authority-wise, syllabus-driven paper design with marks-based structuring in government-style formats, while maintaining a centralized national exam cell dashboard and controlling exam confidentiality and quality assurance.'
    },
    {
      title: 'Examination Technology Philosophy',
      content: "The IEEC platform, under Deepak’s leadership, is built on Bloom’s Taxonomy-based cognitive balance, automated syllabus mapping, and institution-specific exam generation. This ensures valid, reliable, and standardized assessments for schools, colleges, and government bodies."
    },
    {
      title: 'Vision Behind IEEC',
      content: 'IEEC was founded to eliminate manual paper setting errors, repetition and leakage risks, cognitive imbalance in exams, and non-uniform standards, replacing them with AI-driven, government-format structured papers for immediate, reliable, and fair assessments.'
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
                    unoptimized
                  />
                )}
                <h1 className="mt-4 text-2xl font-bold text-center font-headline">Deepak Kumar</h1>
                <p className="text-sm text-muted-foreground text-center">Founder & Chief Exam Cell Officer (CECO)</p>
                <Badge variant="outline" className="mt-2">IEEC, India</Badge>
              </div>
              <div className="md:w-2/3 p-8">
                {sections.map((section, index) => (
                  <div key={index} className="mb-6">
                    <h2 className="text-xl font-semibold mb-2 font-headline text-primary">{section.title}</h2>
                    <p className="text-muted-foreground leading-relaxed">{section.content}</p>
                  </div>
                ))}
                 <div className="mb-6">
                    <h2 className="text-xl font-semibold mb-2 font-headline text-primary">Contact</h2>
                    <p className="text-muted-foreground leading-relaxed">Deepak Kumar<br/>Founder & Chief Exam Cell Officer<br/>Indian Education Exam Cell (IEEC), India</p>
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
