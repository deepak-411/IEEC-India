import { getSession } from '@/app/lib/auth';
import { getPaperRequestsByOrg } from '@/app/lib/data';
import { redirect } from 'next/navigation';
import { OrganizationDashboardClient } from './organization-dashboard-client';

export default async function OrganizationDashboardPage() {
    const session = await getSession();

    if (!session || session.role !== 'organization' || !session.name) {
        redirect('/login');
    }

    const requests = await getPaperRequestsByOrg(session.name);

    return <OrganizationDashboardClient user={session} initialRequests={requests} />;
}
