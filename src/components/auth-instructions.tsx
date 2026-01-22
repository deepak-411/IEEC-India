'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { HardHat } from 'lucide-react';

export function AuthInstructions() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
      <Card className="w-full max-w-lg border-destructive">
        <CardHeader>
          <CardTitle className="flex items-center gap-3 text-xl font-bold text-destructive">
            <HardHat className="w-8 h-8" />
            ACTION REQUIRED: Enable Sign-In Method
          </CardTitle>
          <CardDescription className="pt-2">
            The code is correct, but your Firebase project is blocking logins. 
            <span className="font-bold"> This cannot be fixed with code.</span> You must enable it in the Firebase Console.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-md font-bold">Follow these 4 steps to fix this:</p>
          <ol className="list-decimal list-inside space-y-3 rounded-md border-2 border-dashed border-primary/50 p-6 bg-muted/50 text-base">
              <li>
                Go to the <a href="https://console.firebase.google.com/" target="_blank" rel="noopener noreferrer" className="font-bold underline text-primary">Firebase Console</a>.
              </li>
              <li>
                Select your project: <code className="font-mono bg-muted px-1.5 py-1 rounded">dev-project-70535</code>.
              </li>
              <li>
                Navigate to <span className="font-semibold">Authentication &gt; Sign-in method</span>.
              </li>
              <li>
                Find <span className="font-semibold">Email/Password</span>, click the pencil icon, <span className="font-semibold text-primary">Enable</span> it, and click <span className="font-semibold">Save</span>.
              </li>
          </ol>
          <p className="text-sm text-muted-foreground pt-4 text-center">
            After enabling, refresh this page. This is a one-time setup for your project.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
