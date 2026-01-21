'use client';
import { useState, useTransition } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { createPaperRequest } from '@/app/lib/data'; // This will be a client-side mock action

export default function OrganizationDashboard() {
    const [isPending, startTransition] = useTransition();
    const { toast } = useToast();

    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const formData = new FormData(event.currentTarget);
        const data = Object.fromEntries(formData.entries());

        startTransition(async () => {
            try {
                // In a real app, this would be a server action.
                // For this prototype, we'll simulate it on the client.
                await createPaperRequest({
                    id: Date.now().toString(),
                    organizationName: "My University", // This would come from session
                    organizationType: "university", // This would come from session
                    subject: data.subject as string,
                    class: data.class as string,
                    marks: parseInt(data.marks as string, 10),
                    syllabus: data.syllabus as string,
                });
                toast({
                    title: 'Request Submitted',
                    description: 'Your question paper request has been sent to the Chief Exam Cell Officer.',
                });
                (event.target as HTMLFormElement).reset();
            } catch (error) {
                toast({
                    title: 'Submission Failed',
                    description: 'There was an error submitting your request.',
                    variant: 'destructive',
                });
            }
        });
    };

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold font-headline">Organization Dashboard</h1>
                <p className="text-muted-foreground">Request and manage your question papers.</p>
            </div>

            <Card asChild>
                <form onSubmit={handleSubmit}>
                <CardHeader>
                    <CardTitle>Request a New Question Paper</CardTitle>
                    <CardDescription>Fill out the details below to request a paper. The Chief Exam Cell Officer will generate it for you.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="subject">Subject</Label>
                            <Input id="subject" name="subject" placeholder="e.g., Physics" required />
                        </div>
                         <div className="space-y-2">
                            <Label htmlFor="class">Class / Course</Label>
                            <Input id="class" name="class" placeholder="e.g., 12th Standard or B.Tech CSE" required />
                        </div>
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="marks">Total Marks</Label>
                        <Input id="marks" name="marks" type="number" placeholder="e.g., 100" required />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="syllabus">Syllabus and Notes</Label>
                        <Textarea
                            id="syllabus"
                            name="syllabus"
                            placeholder="Paste the complete syllabus and any relevant notes here..."
                            className="min-h-[200px]"
                            required
                        />
                    </div>
                </CardContent>
                <CardContent>
                    <Button type="submit" disabled={isPending}>
                        {isPending ? 'Submitting...' : 'Submit Request'}
                    </Button>
                </CardContent>
                </form>
            </Card>

             <Card>
                <CardHeader>
                    <CardTitle>Request History</CardTitle>
                    <CardDescription>Your previous requests will appear here.</CardDescription>
                </CardHeader>
                <CardContent>
                    <p className="text-sm text-muted-foreground">No requests made yet.</p>
                </CardContent>
            </Card>
        </div>
    );
}
