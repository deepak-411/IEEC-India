'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';
import { useAuth, useFirestore } from '@/firebase';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Logo } from '@/components/logo';
import { AuthInstructions } from '@/components/auth-instructions';


function SubmitButton({ isPending }: { isPending: boolean }) {
  return (
    <Button type="submit" className="w-full" disabled={isPending}>
      {isPending ? 'Registering...' : 'Create an account'}
    </Button>
  );
}

export default function RegisterPage() {
  const auth = useAuth();
  const db = useFirestore();
  const [organizationName, setOrganizationName] = useState('');
  const [organizationType, setOrganizationType] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isPending, setIsPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isApiBlocked, setIsApiBlocked] = useState(false);
  
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsPending(true);
    setError(null);
    setIsApiBlocked(false);

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      setIsPending(false);
      return;
    }
    if (!organizationType) {
        setError("Please select an organization type.");
        setIsPending(false);
        return;
    }
    if (email.toLowerCase() === 'dk3624897@gmail.com') {
      setError("This email is reserved for administration.");
      setIsPending(false);
      return;
    }

    try {
      if (!auth || !db) {
        setError("Authentication service is not available. Please try again later.");
        setIsPending(false);
        return;
      }
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      await setDoc(doc(db, 'users', user.uid), {
        organizationName,
        organizationType,
        email: user.email,
      });

      router.push('/login');
    } catch (err: any) {
      if (err.code === 'auth/requests-to-this-api-identitytoolkit-method-google.cloud.identitytoolkit.v1.authenticationservice.simplecreateaccount-are-blocked') {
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
          <CardTitle className="text-2xl font-headline">Register</CardTitle>
          <CardDescription>Create your organization&apos;s account</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4">
          <div className="grid gap-2">
            <Label htmlFor="organizationName">Organization Name</Label>
            <Input id="organizationName" name="organizationName" placeholder="e.g., Delhi Public School" required value={organizationName} onChange={e => { setOrganizationName(e.target.value); setError(null); }} />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="organizationType">Organization Type</Label>
            <Select name="organizationType" required onValueChange={value => { setOrganizationType(value); setError(null); }} value={organizationType}>
              <SelectTrigger id="organizationType">
                <SelectValue placeholder="Select type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="school">School</SelectItem>
                <SelectItem value="college">College</SelectItem>
                <SelectItem value="university">University</SelectItem>
                <SelectItem value="government_body">Government Body</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="grid gap-2">
            <Label htmlFor="email">Official Email</Label>
            <Input id="email" type="email" name="email" placeholder="principal@example.com" required value={email} onChange={e => { setEmail(e.target.value); setError(null); }} />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="password">Password</Label>
            <Input id="password" type="password" name="password" required value={password} onChange={e => { setPassword(e.target.value); setError(null); }} />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="confirmPassword">Confirm Password</Label>
            <Input id="confirmPassword" type="password" name="confirmPassword" required value={confirmPassword} onChange={e => { setConfirmPassword(e.target.value); setError(null); }} />
          </div>
          {error && (
            <p className="text-sm font-medium text-destructive">{error}</p>
          )}
        </CardContent>
        <CardFooter className="flex flex-col gap-4">
          <SubmitButton isPending={isPending} />
          <div className="text-center text-sm">
            Already have an account?{' '}
            <Link href="/login" className="underline">
              Sign In
            </Link>
          </div>
        </CardFooter>
        </form>
      </Card>
    </div>
  );
}
