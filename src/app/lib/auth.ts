export type OrganizationProfile = {
  organizationName: string;
  organizationType: 'school' | 'college' | 'university' | 'government_body';
  email: string;
};

// This type is now primarily used by the AuthContext
export type UserSession = {
  uid: string;
  email: string | null;
  role: 'admin' | 'organization';
  profile: OrganizationProfile | null;
};
