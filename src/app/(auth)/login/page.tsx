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
    const isAdminLogin = email === adminEmail;

    try {
      await signInWithEmailAndPassword(auth, email, password);
      
      if (isAdminLogin) {
         router.push('/dashboard/admin');
      } else {
        router.push('/dashboard');
      }
    } catch (err: any) {
      // If the admin user is not found, create it on the fly.
      // This is a one-time setup for the CECO account.
      if (isAdminLogin && err.code === 'auth/user-not-found' && password === 'IEEC2026') {
        try {
          await createUserWithEmailAndPassword(auth, email, password);
          // Now that the user is created, redirect to admin dashboard
          router.push('/dashboard/admin');
        } catch (createErr: any) {
           const errorMessage = "Failed to auto-setup admin account. Please contact support.";
           setError(errorMessage);
           toast({ title: 'Admin Setup Failed', description: errorMessage, variant: 'destructive' });
        }
      } else {
        let errorMessage = "Invalid email or password.";
        if (err.code === 'auth/wrong-password') {
            errorMessage = "The password you entered is incorrect. Please try again.";
        } else if (err.code === 'auth/user-not-found') {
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
