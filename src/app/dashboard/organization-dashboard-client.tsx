'use client';
import { useState, useEffect, useRef } from 'react';
import { collection, addDoc, query, where, getDocs, serverTimestamp, orderBy } from 'firebase/firestore';
import { db } from '@/firebase';
import { useAuth } from '@/contexts/auth-context';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';

type PaperRequest = {
    id: string;
    organizationName: string;
    subject: string;
    class: string;
    marks: number;
};

export function OrganizationDashboardClient() {
    const { user, loading: authLoading } = useAuth();
    const [requests, setRequests] = useState<PaperRequest[]>([]);
    const [loadingData, setLoadingData] = useState(true);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const { toast } = useToast();
    const formRef = useRef<HTMLFormElement>(null);

    const fetchRequests = async (userId: string) => {
        setLoadingData(true);
        const q = query(collection(db, "paperRequests"), where("userId", "==", userId), orderBy("createdAt", "desc"));
        const querySnapshot = await getDocs(q);
        const reqs = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as PaperRequest));
        setRequests(reqs);
        setLoadingData(false);
    };

    useEffect(() => {
        if (user?.uid) {
            fetchRequests(user.uid);
        } else if (!authLoading) {
            setLoadingData(false);
        }
    }, [user, authLoading]);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (!user || !user.profile) {
            toast({ title: 'Error', description: 'You must be logged in to submit a request.', variant: 'destructive'});
            return;
        }

        setIsSubmitting(true);
        const formData = new FormData(e.currentTarget);
        const data = Object.fromEntries(formData.entries());

        try {
            await addDoc(collection(db, "paperRequests"), {
                userId: user.uid,
                organizationName: user.profile.organizationName,
                organizationType: user.profile.organizationType,
                subject: data.subject,
                class: data.class,
                marks: Number(data.marks),
                syllabus: data.syllabus,
                createdAt: serverTimestamp(),
            });
            
            toast({
                title: 'Request Submitted',
                description: 'Your question paper request has been sent.',
            });
            formRef.current?.reset();
            // Refetch data
            await fetchRequests(user.uid);

        } catch (error) {
            console.error("Error adding document: ", error);
            toast({ title: 'Submission Failed', description: 'Could not submit your request.', variant: 'destructive'});
        } finally {
            setIsSubmitting(false);
        }
    };

    if (authLoading) {
        return (
            <div className="space-y-8">
                 <Skeleton className="h-12 w-1/2" />
                 <Skeleton className="h-6 w-3/4" />
                 <Skeleton className="h-[400px] w-full" />
                 <Skeleton className="h-[200px] w-full" />
            </div>
        )
    }

    if (!user) {
        return <p>Redirecting to login...</p>
    }

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold font-headline">Welcome, {user.profile?.organizationName}</h1>
                <p className="text-muted-foreground">Request and manage your question papers.</p>
            </div>

            <Card asChild>
                <form ref={formRef} onSubmit={handleSubmit}>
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
                    </CardContent>
                    <CardContent>
                         <Button type="submit" disabled={isSubmitting}>
                            {isSubmitting ? 'Submitting...' : 'Submit Request'}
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
                    {loadingData ? <p>Loading requests...</p> : requests.length > 0 ? (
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
                                {requests.map(req => (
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
