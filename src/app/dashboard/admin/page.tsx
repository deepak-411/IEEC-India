import { getPaperRequests, getRegisteredUsers } from '@/app/lib/data';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { GeneratePaperClient } from './generate-paper-client';

export default async function AdminDashboardPage() {
  const users = await getRegisteredUsers();
  const requests = await getPaperRequests();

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
          <CardDescription>A list of all registered organizations.</CardDescription>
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
              {users.filter(u => u.email !== 'dk3624897@gmail.com').map(user => (
                <TableRow key={user.id}>
                  <TableCell className="font-medium">{user.organizationName}</TableCell>
                  <TableCell>{user.email}</TableCell>
                  <TableCell>
                    <Badge variant="secondary" className="capitalize">{user.organizationType.replace('_', ' ')}</Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
