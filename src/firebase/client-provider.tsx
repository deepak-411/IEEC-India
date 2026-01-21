'use client';

import { ReactNode } from 'react';
import { firebaseApp, auth, db } from '@/firebase';
import { FirebaseProvider } from './provider';

export const FirebaseClientProvider = ({ children }: { children: ReactNode }) => {
  return (
    <FirebaseProvider value={{ firebaseApp, auth, db }}>
      {children}
    </FirebaseProvider>
  );
};
