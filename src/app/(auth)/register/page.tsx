'use client';

import { useFormStatus } from 'react-dom';
import Link from 'next/link';
import { useActionState, useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';
import { registerAction } from '@/app/actions';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Logo } from '@/components/logo';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" className="w-full" disabled={pending}>
      {pending ? 'Registering...' : 'Create an account'}
    </Button>
  );
}

export default function RegisterPage() {
  const [state, formAction] = useActionState(registerAction, { error: null });
  const { toast } = useToast();

  useEffect(() => {
    if (state?.error) {
      toast({
        title: 'Registration Failed',
        description: state.error,
        variant: 'destructive',
      });
    }
  }, [state, toast]);

  return (
    <div className="flex flex-col items-center space-y-6">
       <Logo />
      <Card className="w-full max-w-sm" asChild>
        <form action={formAction}>
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-headline">Register</CardTitle>
          <CardDescription>Create your organization&apos;s account</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4">
          <div className="grid gap-2">
            <Label htmlFor="organizationName">Organization Name</Label>
            <Input id="organizationName" name="organizationName" placeholder="e.g., Delhi Public School" required />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="organizationType">Organization Type</Label>
            <Select name="organizationType" required>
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
            <Input id="email" type="email" name="email" placeholder="principal@example.com" required />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="password">Password</Label>
            <Input id="password" type="password" name="password" required />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="confirmPassword">Confirm Password</Label>
            <Input id="confirmPassword" type="password" name="confirmPassword" required />
          </div>
           {state?.error && <p className="text-sm text-destructive">{state.error}</p>}
        </CardContent>
        <CardFooter className="flex flex-col gap-4">
          <SubmitButton />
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
