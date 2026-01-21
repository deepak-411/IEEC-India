'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';
import { useAuth, useFirestore } from '@/firebase';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Logo } from '@/components/logo';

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
  const [error, setError] = useState<string | null>(null);
  const [isPending, setIsPending] = useState(false);
  
  const router = useRouter();
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    if (password !== confirmPassword) {
      setError("Passwords don't match");
      return;
    }
    if (!organizationType) {
        setError("Please select an organization type.");
        return;
    }
    if (email.toLowerCase() === 'dk3624897@gmail.com') {
      setError("This email is reserved for the administrator and cannot be used for registration.");
      return;
    }


    setIsPending(true);
    try {
      if (!auth || !db) {
        throw new Error('Firebase is not initialized correctly.');
      }
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      // Store organization info in Firestore
      await setDoc(doc(db, 'users', user.uid), {
        organizationName,
        organizationType,
        email: user.email,
      });

      toast({
        title: 'Registration Successful',
        description: 'Redirecting you to the login page.',
      });
      router.push('/login');
    } catch (err: any) {
      let errorMessage = 'Failed to create account.';
      switch (err.code) {
        case 'auth/email-already-in-use':
          errorMessage = 'An account with this email already exists.';
          break;
        case 'auth/weak-password':
          errorMessage = 'The password is too weak. Please use at least 6 characters.';
          break;
        case 'auth/api-key-not-valid':
          errorMessage = 'Firebase API Key is not valid. Please check your project configuration.';
          break;
        case 'auth/identity-toolkit-api-has-not-been-used-in-project':
        case 'auth/operation-not-allowed':
        case 'auth/requests-to-this-api-identitytoolkit-method-google.cloud.identitytoolkit.v1.authenticationservice.signinwithpassword-are-blocked':
            errorMessage = 'ACTION REQUIRED: Email/Password sign-in is disabled in your Firebase project. To fix this, go to the Firebase Console -> Authentication -> Sign-in method, and enable the "Email/Password" provider.';
            break;
        default:
          errorMessage = err.message || 'An unexpected error occurred during registration.';
          break;
      }
      setError(errorMessage);
      toast({
        title: 'Registration Failed',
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
          <CardTitle className="text-2xl font-headline">Register</CardTitle>
          <CardDescription>Create your organization&apos;s account</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4">
          <div className="grid gap-2">
            <Label htmlFor="organizationName">Organization Name</Label>
            <Input id="organizationName" name="organizationName" placeholder="e.g., Delhi Public School" required value={organizationName} onChange={e => setOrganizationName(e.target.value)} />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="organizationType">Organization Type</Label>
            <Select name="organizationType" required onValueChange={setOrganizationType} value={organizationType}>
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
            <Input id="email" type="email" name="email" placeholder="principal@example.com" required value={email} onChange={e => setEmail(e.target.value)} />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="password">Password</Label>
            <Input id="password" type="password" name="password" required value={password} onChange={e => setPassword(e.target.value)} />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="confirmPassword">Confirm Password</Label>
            <Input id="confirmPassword" type="password" name="confirmPassword" required value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} />
          </div>
           {error && <p className="text-sm text-destructive font-semibold p-2 bg-destructive/10 rounded-md">{error}</p>}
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
