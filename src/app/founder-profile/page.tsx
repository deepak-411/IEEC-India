import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { GraduationCap, Briefcase, UserCheck, Eye, ListChecks, ListX } from 'lucide-react';

export default function FounderProfilePage() {
  const founderImage = PlaceHolderImages.find(p => p.id === 'founder-photo');

  return (
    <div className="flex min-h-screen flex-col bg-muted/30">
      <Header />
      <main className="flex-1">
        <div className="container mx-auto max-w-6xl py-12 px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Left Column */}
            <div className="md:col-span-1 space-y-8">
              {/* Founder Card */}
              <Card className="overflow-hidden text-center bg-background">
                <CardContent className="p-8">
                  {founderImage && (
                    <Image
                      src={founderImage.imageUrl}
                      alt="Founder Deepak Kumar"
                      width={150}
                      height={150}
                      className="rounded-full object-cover border-4 border-primary/20 shadow-lg mx-auto"
                      data-ai-hint={founderImage.imageHint}
                    />
                  )}
                  <h1 className="mt-4 text-2xl font-bold font-headline">Deepak Kumar</h1>
                  <p className="text-sm text-primary font-semibold">Founder & Chief Exam Cell Officer (CECO)</p>
                  <Badge variant="outline" className="mt-2">Indian Education Exam Cell (IEEC), India</Badge>
                </CardContent>
              </Card>

              {/* Education Card */}
              <Card className="bg-background">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-lg font-headline">
                    <GraduationCap className="w-5 h-5 text-primary" />
                    Education
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="font-semibold">B.Tech, Computer Science & Engineering</p>
                  <p className="text-sm text-muted-foreground">Maharishi Markandeshwar (Deemed to be University), Haryana</p>
                </CardContent>
              </Card>
            </div>

            {/* Right Column */}
            <div className="md:col-span-2 space-y-8">
              {/* Professional Summary Card */}
              <Card className="bg-background">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-lg font-headline">
                    <Briefcase className="w-5 h-5 text-primary" />
                    Brief Professional Summary
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-muted-foreground space-y-4 text-sm leading-relaxed">
                   <p>Deepak Kumar is a Software Engineer and Examination Systems Specialist with over four years of professional and research experience in software development, artificial intelligence, and automated assessment systems. He is the Founder and Chief Exam Cell Officer of Indian Education Exam Cell (IEEC), India, an examination technology platform designed for structured, syllabus-based, and standardized question paper generation for academic and government examinations.</p>
                   <p>His professional background combines technical expertise, experience in high-security environments, and direct exposure to national-level competitive examinations, making him suitably qualified to lead an examination-oriented technology organization.</p>
                </CardContent>
              </Card>
              
              {/* Role & Philosophy Card */}
              <Card className="bg-background">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-lg font-headline">
                    <UserCheck className="w-5 h-5 text-primary" />
                    Founder's Role & Philosophy
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground space-y-4">
                  <div>
                    <p className="font-semibold text-foreground mb-2">As Chief Exam Cell Officer, Deepak Kumar:</p>
                    <ul className="list-disc pl-5 space-y-1">
                      <li>Holds sole authorization for final question paper generation.</li>
                      <li>Supervises all registered organizations and maintains a centralized national dashboard.</li>
                      <li>Controls exam confidentiality, quality assurance, and AI algorithm integrity.</li>
                    </ul>
                  </div>
                  <div>
                    <p className="font-semibold text-foreground mb-2">The IEEC platform is built on a philosophy of:</p>
                    <ul className="list-disc pl-5 space-y-1">
                      <li><span className="font-semibold">Cognitive Balance:</span> Using Bloom's Taxonomy for a mix of LOTS & HOTS questions.</li>
                      <li><span className="font-semibold">Standardization:</span> Authority-specific, syllabus-driven, and marks-based structuring.</li>
                      <li><span className="font-semibold">Automation:</span> Immediate, error-free paper creation in official formats (CBSE/NTA-like).</li>
                    </ul>
                  </div>
                </CardContent>
              </Card>

              {/* Vision Card */}
              <Card className="bg-background">
                 <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-lg font-headline">
                    <Eye className="w-5 h-5 text-primary" />
                    Vision: Solving Core Examination Challenges
                  </CardTitle>
                </CardHeader>
                <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-8 text-sm">
                    <div>
                        <h3 className="font-semibold text-destructive mb-3">Problems to Eliminate</h3>
                         <ul className="space-y-2 text-muted-foreground">
                            <li className="flex items-start gap-2"><ListX className="w-4 h-4 mt-1 text-destructive/50 shrink-0"/><span>Manual paper setting errors</span></li>
                            <li className="flex items-start gap-2"><ListX className="w-4 h-4 mt-1 text-destructive/50 shrink-0"/><span>Repetition and leakage risks</span></li>
                            <li className="flex items-start gap-2"><ListX className="w-4 h-4 mt-1 text-destructive/50 shrink-0"/><span>Cognitive imbalance in exams</span></li>
                            <li className="flex items-start gap-2"><ListX className="w-4 h-4 mt-1 text-destructive/50 shrink-0"/><span>Non-uniform standards across institutions</span></li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="font-semibold text-primary mb-3">Solutions Provided</h3>
                        <ul className="space-y-2 text-muted-foreground">
                            <li className="flex items-start gap-2"><ListChecks className="w-4 h-4 mt-1 text-primary/80 shrink-0"/><span>AI-driven question paper generation</span></li>
                            <li className="flex items-start gap-2"><ListChecks className="w-4 h-4 mt-1 text-primary/80 shrink-0"/><span>Government-format structured papers</span></li>
                            <li className="flex items-start gap-2"><ListChecks className="w-4 h-4 mt-1 text-primary/80 shrink-0"/><span>Immediate, reliable, and fair assessments</span></li>
                        </ul>
                    </div>
                </CardContent>
              </Card>

            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
