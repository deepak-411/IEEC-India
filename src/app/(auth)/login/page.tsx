'use client';

import Link from 'next/link';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { useAuth } from '@/firebase';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Logo } from '@/components/logo';
import { AuthInstructions } from '@/components/auth-instructions';

function SubmitButton({ isPending, text }: { isPending: boolean, text: string }) {
  return (
    <Button type="submit" className="w-full" disabled={isPending}>
      {isPending ? `${text}...` : text}
    </Button>
  );
}

export default function LoginPage() {
  const auth = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isPending, setIsPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isApiBlocked, setIsApiBlocked] = useState(false);
  
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsPending(true);
    setError(null);
    setIsApiBlocked(false);

    const isAdminLogin = email.toLowerCase() === 'dk3624897@gmail.com';

    try {
      if (!auth) {
        setError("Authentication service is not available. Please try again later.");
        setIsPending(false);
        return;
      }
      await signInWithEmailAndPassword(auth, email, password);
      if (isAdminLogin) {
        router.push('/dashboard/admin');
      } else {
        router.push('/dashboard');
      }
    } catch (err: any) {
        if (err.code === 'auth/requests-to-this-api-identitytoolkit-method-google.cloud.identitytoolkit.v1.authenticationservice.signinwithpassword-are-blocked') {
          setIsApiBlocked(true);
        } else {
          setError(err.message);
        }
        console.error(err);
    } finally {
      setIsPending(false);
    }
  };

  if (isApiBlocked) {
    return <AuthInstructions />;
  }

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
            <Input id="email" type="email" name="email" placeholder="officer@example.com" required value={email} onChange={(e) => { setEmail(e.target.value); setError(null); }} />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="password">Password</Label>
            <Input id="password" type="password" name="password" required value={password} onChange={(e) => { setPassword(e.target.value); setError(null); }} />
          </div>
          {error && (
            <p className="text-sm font-medium text-destructive">{error}</p>
          )}
        </CardContent>
        <CardFooter className="flex flex-col gap-4">
          <SubmitButton isPending={isPending} text="Sign In" />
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
