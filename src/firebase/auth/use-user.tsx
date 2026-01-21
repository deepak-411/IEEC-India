'use client';

import { useEffect, useState } from 'react';
import { onAuthStateChanged, User as FirebaseUser } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { useAuth, useFirestore } from '@/firebase/provider';
import type { OrganizationProfile } from './types';


export type UserSession = {
  uid: string;
  email: string | null;
  role: 'admin' | 'organization';
  profile: OrganizationProfile | null;
};

export const useUser = () => {
  const auth = useAuth();
  const db = useFirestore();
  const [user, setUser] = useState<UserSession | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser: FirebaseUser | null) => {
      if (firebaseUser) {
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
                 setUser(null);
            }
        }
      } else {
        setUser(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, [auth, db]);

  return { user, loading };
};
