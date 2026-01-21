'use client';

import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { onAuthStateChanged, User } from 'firebase/auth';
import { auth, db } from '@/firebase';
import { doc, getDoc } from 'firebase/firestore';
import { OrganizationProfile } from '@/app/lib/auth';

export type UserSession = {
  uid: string;
  email: string | null;
  role: 'admin' | 'organization';
  profile: OrganizationProfile | null;
};

const AuthContext = createContext<{ user: UserSession | null; loading: boolean }>({
  user: null,
  loading: true,
});

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<UserSession | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser: User | null) => {
      if (firebaseUser) {
        // Hardcoded admin check
        if (firebaseUser.email === 'dk3624897@gmail.com') {
             setUser({
                uid: firebaseUser.uid,
                email: firebaseUser.email,
                role: 'admin',
                profile: {
                  organizationName: 'Chief Exam Cell',
                  organizationType: 'government_body',
                  email: firebaseUser.email,
                },
             });
        } else {
            const userDocRef = doc(db, 'users', firebaseUser.uid);
            const userDoc = await getDoc(userDocRef);
            if (userDoc.exists()) {
                setUser({
                    uid: firebaseUser.uid,
                    email: firebaseUser.email,
                    role: 'organization',
                    profile: userDoc.data() as OrganizationProfile
                });
            } else {
                 // If profile doesn't exist, this is an incomplete registration.
                 // For robustness, treat as logged out.
                 setUser(null);
            }
        }
      } else {
        setUser(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  return <AuthContext.Provider value={{ user, loading }}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);
