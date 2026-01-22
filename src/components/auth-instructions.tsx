'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { HardHat } from 'lucide-react';

export function AuthInstructions() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
      <Card className="w-full max-w-lg">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-xl">
            <HardHat className="w-6 h-6 text-destructive" />
            Configuration Required
          </CardTitle>
          <CardDescription>
            Your app is correctly coded, but your Firebase project is blocking logins.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Alert variant="destructive">
            <AlertTitle className="font-bold">Error: Email/Password Sign-In is Disabled</AlertTitle>
            <AlertDescription>
              The error <code className="font-mono text-xs">auth/...are-blocked</code> means you must enable this provider in the Firebase Console.
            </AlertDescription>
          </Alert>

          <div className="space-y-2 text-sm">
              <p className="font-bold">Please follow these steps to fix this:</p>
              <ol className="list-decimal list-inside space-y-2 rounded-md border p-4 bg-muted/50">
                  <li>Go to the <a href="https://console.firebase.google.com/" target="_blank" rel="noopener noreferrer" className="underline text-primary">Firebase Console</a>.</li>
                  <li>Select your project: <code className="font-mono text-xs bg-muted px-1 py-0.5 rounded">dev-project-70535</code>.</li>
                  <li>In the left menu, go to <span className="font-semibold">Authentication</span> (under the "Build" section).</li>
                  <li>Click the <span className="font-semibold">Sign-in method</span> tab.</li>
                  <li>Find <span className="font-semibold">Email/Password</span> in the list and click the pencil icon to edit.</li>
                  <li>Toggle the switch to <span className="font-semibold text-primary">Enable</span> it and click <span className="font-semibold">Save</span>.</li>
              </ol>
          </div>
          <p className="text-xs text-muted-foreground pt-4">
            Once you have enabled this setting, please refresh this page to sign in. This is a one-time setup step for your Firebase project. This action cannot be performed from the code.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
