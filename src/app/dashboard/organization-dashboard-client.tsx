'use client';
import { useActionState, useEffect, useRef } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { createPaperRequestAction } from '@/app/actions';
import { UserSession } from '@/app/lib/auth';
import { PaperRequest } from '@/app/lib/data';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { useFormStatus } from 'react-dom';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending ? 'Submitting...' : 'Submit Request'}
    </Button>
  );
}

export function OrganizationDashboardClient({ user, initialRequests }: { user: UserSession, initialRequests: PaperRequest[] }) {
    const [state, formAction] = useActionState(createPaperRequestAction, { error: null, success: false });
    const { toast } = useToast();
    const formRef = useRef<HTMLFormElement>(null);

    useEffect(() => {
        if (state.error) {
            toast({
                title: 'Submission Failed',
                description: state.error,
                variant: 'destructive',
            });
        }
        if (state.success) {
            toast({
                title: 'Request Submitted',
                description: 'Your question paper request has been sent.',
            });
            formRef.current?.reset();
            // In a real app with a database, you'd revalidate the path
            // to refresh the request list. For this prototype, a page
            // refresh will show the new request.
        }
    }, [state, toast]);

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold font-headline">Welcome, {user.name}</h1>
                <p className="text-muted-foreground">Request and manage your question papers.</p>
            </div>

            <Card asChild>
                <form ref={formRef} action={formAction}>
                    <CardHeader>
                        <CardTitle>Request a New Question Paper</CardTitle>
                        <CardDescription>Fill out the details below. The Chief Exam Cell Officer will generate it for you.</CardDescription>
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
                        {state?.error && <p className="text-sm text-destructive">{state.error}</p>}
                    </CardContent>
                    <CardContent>
                        <SubmitButton />
                    </CardContent>
                </form>
            </Card>

             <Card>
                <CardHeader>
                    <CardTitle>Request History</CardTitle>
                    <CardDescription>Your previous requests will appear here.</CardDescription>
                </CardHeader>
                <CardContent>
                    {initialRequests.length > 0 ? (
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Subject</TableHead>
                                    <TableHead>Class/Course</TableHead>
                                    <TableHead>Marks</TableHead>
                                    <TableHead>Status</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {initialRequests.map(req => (
                                    <TableRow key={req.id}>
                                        <TableCell className="font-medium">{req.subject}</TableCell>
                                        <TableCell>{req.class}</TableCell>
                                        <TableCell>{req.marks}</TableCell>
                                        <TableCell><Badge variant="outline">Pending</Badge></TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    ) : (
                        <p className="text-sm text-muted-foreground">No requests made yet.</p>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}
