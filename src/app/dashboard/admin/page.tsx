'use client';
import { useState, useEffect } from 'react';
import { collection, getDocs, orderBy, query } from 'firebase/firestore';
import { db } from '@/firebase';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { GeneratePaperClient, PaperRequest } from './generate-paper-client';
import { Skeleton } from '@/components/ui/skeleton';

// Matches Firestore schema
type UserProfile = {
    id: string;
    organizationName: string;
    organizationType: 'school' | 'college' | 'university' | 'government_body';
    email: string;
};

export default function AdminDashboardPage() {
  const [users, setUsers] = useState<UserProfile[]>([]);
  const [requests, setRequests] = useState<PaperRequest[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        // Fetch users
        const usersSnapshot = await getDocs(collection(db, "users"));
        const usersList = usersSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as UserProfile));
        setUsers(usersList);

        // Fetch requests
        const reqQuery = query(collection(db, "paperRequests"), orderBy("createdAt", "desc"));
        const requestsSnapshot = await getDocs(reqQuery);
        const requestsList = requestsSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as PaperRequest));
        setRequests(requestsList);
      } catch(error) {
        console.error("Failed to fetch admin data:", error)
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
     return (
         <div className="space-y-8">
             <div className="space-y-2">
                <Skeleton className="h-10 w-1/2" />
                <Skeleton className="h-5 w-3/4" />
             </div>
             <div className="grid gap-8 md:grid-cols-2">
                 <Skeleton className="h-[400px] w-full" />
                 <Skeleton className="h-[500px] w-full" />
             </div>
             <Skeleton className="h-[300px] w-full" />
         </div>
     );
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold font-headline">Chief Exam Cell Officer Dashboard</h1>
        <p className="text-muted-foreground">Oversee organizations and generate question papers.</p>
      </div>

      <GeneratePaperClient requests={requests} />
      
      <Card>
        <CardHeader>
          <CardTitle>Registered Organizations</CardTitle>
          <CardDescription>A list of all registered organizations from Firestore.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Organization Name</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Type</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {users.length > 0 ? users.filter(u => u.email !== 'dk3624897@gmail.com').map(user => (
                <TableRow key={user.id}>
                  <TableCell className="font-medium">{user.organizationName}</TableCell>
                  <TableCell>{user.email}</TableCell>
                  <TableCell>
                    <Badge variant="secondary" className="capitalize">{user.organizationType.replace('_', ' ')}</Badge>
                  </TableCell>
                </TableRow>
              )) : (
                <TableRow>
                  <TableCell colSpan={3} className="text-center">No organizations registered yet.</TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
