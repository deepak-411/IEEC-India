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

    const isAdminLogin = email.toLowerCase() === 'dk3624897@gmail.com';

    // Handle Admin Login separately for clarity
    if (isAdminLogin) {
      if (password !== 'IEEC2026') {
        const adminError = "The password for the CECO account is incorrect.";
        setError(adminError);
        toast({ title: 'Admin Login Failed', description: adminError, variant: 'destructive' });
        setIsPending(false);
        return;
      }

      try {
        // Try to sign in first
        await signInWithEmailAndPassword(auth, email, password);
        router.push('/dashboard/admin');
      } catch (signInError: any) {
        // If sign-in fails because the user doesn't exist, create it
        if (signInError.code === 'auth/user-not-found' || signInError.code === 'auth/invalid-credential') {
          try {
            await createUserWithEmailAndPassword(auth, email, password);
            // Successful creation also signs the user in
            router.push('/dashboard/admin');
          } catch (createError: any) {
            // If creation fails because the email is already in use, it means user exists but the password was incorrect during the initial signIn.
            if (createError.code === 'auth/email-already-in-use') {
                 const passError = "The CECO account exists, but the password provided was incorrect.";
                 setError(passError);
                 toast({ title: 'Admin Login Failed', description: passError, variant: 'destructive' });
            } else {
                // Another error during creation
                const creationError = "An unexpected error occurred while setting up the admin account.";
                setError(creationError);
                toast({ title: 'Admin Setup Failed', description: creationError, variant: 'destructive' });
            }
          }
        } else {
            // Other sign-in error for admin (e.g. network issue)
            const genericAdminError = "An unexpected error occurred during admin sign-in.";
            setError(genericAdminError);
            toast({ title: 'Admin Login Failed', description: genericAdminError, variant: 'destructive' });
        }
      } finally {
        setIsPending(false);
      }
      return; // End execution for admin
    }


    // Handle Regular Organization Login
    try {
      await signInWithEmailAndPassword(auth, email, password);
      router.push('/dashboard');
    } catch (error: any) {
      let errorMessage = "Invalid credentials. Please check your email and password.";
      if (error.code === 'auth/user-not-found') {
        errorMessage = "No account found with this email. Please register first.";
      } else if (error.code === 'auth/wrong-password' || error.code === 'auth/invalid-credential') {
        errorMessage = "The password you entered is incorrect. Please try again.";
      }
      setError(errorMessage);
      toast({
        title: 'Login Failed',
        description: errorMessage,
        variant: 'destructive',
      });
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
