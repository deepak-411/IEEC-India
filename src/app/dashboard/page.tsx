import { OrganizationDashboardClient } from './organization-dashboard-client';

export default function OrganizationDashboardPage() {
    // The client component will handle auth checks and fetching its own data
    return <OrganizationDashboardClient />;
}
