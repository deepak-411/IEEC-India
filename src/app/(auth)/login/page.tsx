'use client';

import Link from 'next/link';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword } from 'firebase/auth';
import { auth } from '@/firebase';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Logo } from '@/components/logo';
import { useToast } from '@/hooks/use-toast';

function SubmitButton({ isPending }: { isPending: boolean }) {
  return (
    <Button type="submit" className="w-full" disabled={isPending}>
      {isPending ? 'Signing In...' : 'Sign In'}
    </Button>
  );
}

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isPending, setIsPending] = useState(false);
  
  const router = useRouter();
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setIsPending(true);

    const adminEmail = 'dk3624897@gmail.com';
    const isAdminLogin = email.toLowerCase() === adminEmail;

    try {
      await signInWithEmailAndPassword(auth, email, password);
      
      if (isAdminLogin) {
         router.push('/dashboard/admin');
      } else {
        router.push('/dashboard');
      }
    } catch (signInErr: any) {
      // Special "create-on-the-fly" logic for the admin user
      const isCorrectAdminPassword = password === 'IEEC2026';
      
      if (isAdminLogin && isCorrectAdminPassword && (signInErr.code === 'auth/user-not-found' || signInErr.code === 'auth/invalid-credential')) {
        try {
          // Attempt to create the admin account
          await createUserWithEmailAndPassword(auth, email, password);
          // If successful, user is also signed in, so we can redirect
          router.push('/dashboard/admin');
        } catch (createErr: any) {
          // This catch block runs if createUserWithEmailAndPassword fails.
          let errorMessage;
          if (createErr.code === 'auth/email-already-in-use') {
            // This implies the user exists, but the password for signIn was wrong.
            errorMessage = "The password you entered is incorrect. Please try again.";
          } else {
            // Another error during creation (e.g., weak password, network issue)
            errorMessage = "Failed to set up admin account. Please contact support.";
          }
          setError(errorMessage);
          toast({ title: 'Login Failed', description: errorMessage, variant: 'destructive' });
        }
      } else {
        // Generic error handling for all other cases
        let errorMessage = "Invalid email or password.";
        if (signInErr.code === 'auth/wrong-password' || signInErr.code === 'auth/invalid-credential') {
            errorMessage = "The password you entered is incorrect. Please try again.";
        } else if (signInErr.code === 'auth/user-not-found') {
            errorMessage = "No account found with this email address.";
        }
        setError(errorMessage);
        toast({
          title: 'Login Failed',
          description: errorMessage,
          variant: 'destructive',
        });
      }
    } finally {
      setIsPending(false);
    }
  };

  return (
    <div className="flex flex-col items-center space-y-6">
      <Logo />
      <Card className="w-full max-w-sm" asChild>
        <form onSubmit={handleSubmit}>
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-headline">Sign In</CardTitle>
          <CardDescription>Enter your credentials to access your account</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4">
          <div className="grid gap-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" name="email" placeholder="officer@example.com" required value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="password">Password</Label>
            <Input id="password" type="password" name="password" required value={password} onChange={(e) => setPassword(e.target.value)} />
          </div>
          {error && <p className="text-sm text-destructive">{error}</p>}
        </CardContent>
        <CardFooter className="flex flex-col gap-4">
          <SubmitButton isPending={isPending} />
          <div className="text-center text-sm">
            Don&apos;t have an account?{' '}
            <Link href="/register" className="underline">
              Register
            </Link>
          </div>
        </CardFooter>
        </form>
      </Card>
    </div>
  );
}
