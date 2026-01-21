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
import { useToast } from '@/hooks/use-toast';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';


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
  const [error, setError] = useState<string | null>(null);
  const [isPending, setIsPending] = useState(false);
  const [showApiErrorDialog, setShowApiErrorDialog] = useState(false);
  
  const router = useRouter();
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setIsPending(true);

    const isAdminLogin = email.toLowerCase() === 'dk3624897@gmail.com';

    try {
      if (!auth) {
        throw new Error('Firebase Auth is not initialized.');
      }
      await signInWithEmailAndPassword(auth, email, password);
      if (isAdminLogin) {
        router.push('/dashboard/admin');
      } else {
        router.push('/dashboard');
      }
    } catch (error: any) {
        const specialErrorCode = 'auth/requests-to-this-api-identitytoolkit-method-google.cloud.identitytoolkit.v1.authenticationservice.signinwithpassword-are-blocked';
        if (error.code === specialErrorCode) {
            setShowApiErrorDialog(true);
        } else {
            let errorMessage = `Invalid credentials. Please check your email and password.`;
            switch (error.code) {
                case 'auth/user-not-found':
                case 'auth/invalid-credential':
                    errorMessage = `No account found with this email. Please check for typos or register.`;
                    if (isAdminLogin) errorMessage = 'Admin account does not exist.';
                    break;
                case 'auth/wrong-password':
                    errorMessage = `The password you entered is incorrect. Please try again.`;
                    break;
                case 'auth/api-key-not-valid':
                    errorMessage = 'Firebase API Key is not valid. Please check your project configuration.';
                    break;
                default:
                    errorMessage = error.message || `An unexpected error occurred during login.`;
                    break;
            }
            setError(errorMessage);
            toast({
                title: `${isAdminLogin ? 'Admin' : 'Organization'} Login Failed`,
                description: errorMessage,
                variant: 'destructive',
            });
        }
    } finally {
      setIsPending(false);
    }
  };

  return (
    <>
      <AlertDialog open={showApiErrorDialog} onOpenChange={setShowApiErrorDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Action Required in Firebase Console</AlertDialogTitle>
            <AlertDialogDescription>
              <div className="space-y-4 pt-4 text-sm text-foreground">
                <p>Your app's code is working, but a security setting in your Firebase project is blocking logins.</p>
                <p className="font-semibold">To fix this, you must enable the "Email/Password" sign-in provider.</p>
                <ol className="list-decimal list-inside space-y-2 bg-muted/50 p-4 rounded-lg">
                  <li>Go to the <a href="https://console.firebase.google.com/" target="_blank" rel="noopener noreferrer" className="underline text-primary font-medium">Firebase Console</a>.</li>
                  <li>Select your project: <strong className="text-primary">dev-project-70535</strong>.</li>
                  <li>In the left menu, navigate to: <br/><strong>Build &gt; Authentication</strong>.</li>
                  <li>Click the <strong>Sign-in method</strong> tab.</li>
                  <li>Find <strong>Email/Password</strong> in the list, click it, then toggle it to <strong>Enabled</strong>.</li>
                  <li>Click <strong>Save</strong>.</li>
                </ol>
                <p>Once you've done this, close this pop-up and try logging in again.</p>
              </div>
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogAction onClick={() => setShowApiErrorDialog(false)}>Close</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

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
            {error && <p className="text-sm text-destructive font-semibold p-2 bg-destructive/10 rounded-md">{error}</p>}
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
    </>
  );
}
