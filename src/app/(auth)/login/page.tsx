
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useSearchParams, useRouter } from 'next/navigation';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, GoogleAuthProvider, signInWithRedirect, getRedirectResult, updateProfile } from 'firebase/auth';
import { firebaseApp } from '@/lib/firebase-config';
import { Loader2, Compass } from 'lucide-react';
import { saveUserData } from '@/services/user-service';

const loginSchema = z.object({
  email: z.string().email('Invalid email address.'),
  password: z.string().min(1, 'Password is required.'),
});

const registerSchema = z.object({
  fullName: z.string().min(1, 'Full name is required.'),
  email: z.string().email('Invalid email address.'),
  password: z.string().min(6, 'Password must be at least 6 characters.'),
});

function GoogleIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="24px" height="24px" {...props}>
      <path fill="#FFC107" d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12c0-6.627,5.373-12,12-12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C12.955,4,4,12.955,4,24c0,11.045,8.955,20,20,20c11.045,0,20-8.955,20-20C44,22.659,43.862,21.35,43.611,20.083z"/>
      <path fill="#FF3D00" d="M6.306,14.691l6.571,4.819C14.655,15.108,18.961,12,24,12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C16.318,4,9.656,8.337,6.306,14.691z"/>
      <path fill="#4CAF50" d="M24,44c5.166,0,9.86-1.977,13.409-5.192l-6.19-5.238C29.211,35.091,26.715,36,24,36c-5.222,0-9.619-3.317-11.283-7.946l-6.522,5.025C9.505,39.556,16.227,44,24,44z"/>
      <path fill="#1976D2" d="M43.611,20.083H42V20H24v8h11.303c-0.792,2.237-2.231,4.166-4.087,5.574l6.19,5.238C39.986,36.687,44,30.887,44,24C44,22.659,43.862,21.35,43.611,20.083z"/>
    </svg>
  );
}


export default function LoginPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { toast } = useToast();
  const [mode, setMode] = useState('login'); // 'login' or 'register'
  const [isLoading, setIsLoading] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);
  const auth = getAuth(firebaseApp);
  
  useEffect(() => {
    const checkRedirect = async () => {
        try {
            // Set loading true for Google redirect flow
            setIsGoogleLoading(true);
            const result = await getRedirectResult(auth);
            if (result) {
                const user = result.user;
                await saveUserData(user.uid, {
                    fullName: user.displayName,
                    email: user.email,
                });
                toast({
                    title: "Success!",
                    description: "You've been logged in with Google.",
                });
                router.push('/dashboard');
            }
        } catch (error) {
            handleAuthError(error);
        } finally {
            // Stop loading only after check is complete
            setIsGoogleLoading(false);
        }
    }
    checkRedirect();
  }, [auth, router, toast]);

  useEffect(() => {
    setMode(searchParams.get('mode') === 'register' ? 'register' : 'login');
  }, [searchParams]);

  const formSchema = mode === 'login' ? loginSchema : registerSchema;

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: '',
      password: '',
      ...(mode === 'register' && { fullName: '' }),
    },
  });

  const handleAuthError = (error: any) => {
    console.error("Firebase Auth Error: ", error);
    let description = 'An unexpected error occurred. Please try again.';
    if (error.code) {
        switch (error.code) {
            case 'auth/user-not-found':
            case 'auth/wrong-password':
            case 'auth/invalid-credential':
                description = 'Invalid email or password.';
                break;
            case 'auth/email-already-in-use':
                description = 'This email is already registered. Please log in.';
                break;
            case 'auth/weak-password':
                description = 'The password is too weak. Please choose a stronger one.';
                break;
             case 'auth/popup-closed-by-user':
             case 'auth/redirect-cancelled-by-user':
                description = 'Google sign-in was cancelled.';
                break;
            case 'auth/popup-blocked':
                 description = 'Please enable pop-ups for this site to sign in with Google.';
                 break;
            case 'auth/unauthorized-domain':
                description = 'This domain is not authorized for Google sign-in. Please contact support.';
                break;
        }
    }
    toast({
      variant: "destructive",
      title: "Authentication Failed",
      description,
    });
  };

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    setIsLoading(true);
    try {
      if (mode === 'register' && 'fullName' in values) {
        const userCredential = await createUserWithEmailAndPassword(auth, values.email, values.password);
        await updateProfile(userCredential.user, { displayName: values.fullName });
        await saveUserData(userCredential.user.uid, {
            fullName: values.fullName,
            email: values.email,
        });

      } else {
        await signInWithEmailAndPassword(auth, values.email, values.password);
      }
      toast({
        title: "Success!",
        description: mode === 'login' ? "You've been logged in." : "Your account has been created.",
      });
      router.push('/dashboard');
    } catch (error) {
      handleAuthError(error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setIsGoogleLoading(true);
    const provider = new GoogleAuthProvider();
    await signInWithRedirect(auth, provider);
  };


  const toggleMode = () => {
    const newMode = mode === 'login' ? 'register' : 'login';
    setMode(newMode);
    router.replace(`/login?mode=${newMode}`, { scroll: false });
    form.reset({
        email: '',
        password: '',
        ...(newMode === 'register' && { fullName: '' }),
    });
  };

  return (
    <div className="flex flex-col items-center justify-center p-4">
      <div className="text-center mb-8">
        <Link href="/" className="flex items-center gap-2 justify-center mb-2">
            <Compass className="h-8 w-8 text-primary" />
            <span className="font-bold text-2xl">CareerCompass AI</span>
        </Link>
        <p className="text-muted-foreground">Find your future with AI-powered career guidance.</p>
      </div>
      <Card className="w-full max-w-md bg-card/60 backdrop-blur-sm">
        <CardHeader>
          <CardTitle>{mode === 'login' ? 'Welcome Back!' : 'Create an Account'}</CardTitle>
          <CardDescription>
            {mode === 'login' ? 'Sign in to continue your journey.' : 'Fill in the details to get started.'}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              {mode === 'register' && (
                <FormField
                  control={form.control}
                  name="fullName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Full Name</FormLabel>
                      <FormControl>
                        <Input placeholder="John Doe" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              )}
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                      <Input placeholder="you@example.com" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Password</FormLabel>
                    <FormControl>
                      <Input type="password" placeholder="••••••••" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" className="w-full bg-gradient-to-r from-primary to-accent text-primary-foreground" disabled={isLoading || isGoogleLoading} aria-label={mode === 'login' ? "Login to your Pathfinder account" : "Create your Pathfinder account"}>
                {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                {mode === 'login' ? 'Login' : 'Register'}
              </Button>
            </form>
          </Form>

          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-background px-2 text-muted-foreground">Or continue with</span>
            </div>
          </div>
          
          <Button variant="outline" className="w-full" onClick={handleGoogleSignIn} disabled={isLoading || isGoogleLoading}>
             {isGoogleLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <GoogleIcon className="mr-2" />}
            Continue with Google
          </Button>

          <div className="mt-6 text-center text-sm">
            <p className="text-muted-foreground">
              {mode === 'login' ? "Don't have an account?" : "Already have an account?"}
              <Button variant="link" onClick={toggleMode} className="font-semibold text-primary">
                {mode === 'login' ? 'Register' : 'Login'}
              </Button>
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
