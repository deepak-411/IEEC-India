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
      title: 'About the Founder',
      content: "IEEC was founded by Deepak Kumar, a Software Engineer and Examination Systems Specialist. His vision was to create a solution that replaces outdated manual processes with an immediate, reliable, and incorruptible system. As the Chief Exam Cell Officer (CECO), he brings his expertise in software, AI, and high-security environments to oversee all operations, ensuring the platform meets the highest standards of confidentiality and quality assurance."
    },
    {
      title: 'Contact',
      content: "For inquiries, please contact:<br/>Deepak Kumar<br/>Founder & Chief Exam Cell Officer<br/>Indian Education Exam Cell (IEEC), India<br/>Email: dk3624897@gmail.com<br/>Address: Pimpoli, Near Barvi Dam, Badlapur, Mumbai, Maharashtra"
    }
  ];

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-1">
        <div className="container mx-auto max-w-4xl py-12 px-4">
          <Card>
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
                    <h1 className="text-3xl font-bold font-headline text-primary">Founder's Profile</h1>
                </div>
                {sections.map((section, index) => (
                  <div key={index} className="mb-6">
                    <h2 className="text-xl font-semibold mb-2 font-headline text-primary">{section.title}</h2>
                    <p className="text-muted-foreground leading-relaxed" dangerouslySetInnerHTML={{ __html: section.content }}></p>
                  </div>
                ))}
              </div>
            </div>
          </Card>
        </div>
      </main>
      <Footer />
    </div>
  );
}
