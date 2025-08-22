
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/auth-context';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Compass, LogIn, UserPlus } from 'lucide-react';

export function LoginPage() {
  const [isRegisterMode, setIsRegisterMode] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const { login, register, loginWithGoogle } = useAuth();
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (isRegisterMode) {
      if (!name || !email || !password) {
        setError('Please fill in all fields.');
        return;
      }
      try {
        await register(email, password, name);
        router.push('/dashboard');
      } catch (err) {
        if (err instanceof Error) {
            setError(err.message);
        } else {
            setError('An unknown registration error occurred.');
        }
      }
    } else {
      if (!email || !password) {
        setError('Please enter both email and password.');
        return;
      }
      try {
        await login(email, password);
        router.push('/dashboard');
      } catch (err) {
        setError('Invalid email or password. Please try again.');
      }
    }
  };

  const handleGoogleLogin = async () => {
    try {
      await loginWithGoogle();
      router.push('/dashboard');
    } catch (err) {
      setError('Failed to log in with Google. Please try again.');
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSubmit(e as unknown as React.FormEvent);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      <Card className="w-full max-w-md bg-card/80 backdrop-blur-lg shadow-2xl">
        <CardHeader className="text-center">
          <div className="flex justify-center items-center gap-2 mb-4 mx-auto">
            <Compass className="h-8 w-8 text-primary" />
            <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent/80">CareerCompass AI</h1>
          </div>
          <CardTitle className="text-2xl font-semibold">{isRegisterMode ? 'Create an Account' : 'Welcome Back'}</CardTitle>
          <CardDescription>{isRegisterMode ? 'Start your journey with us today.' : 'Enter your credentials to access your dashboard.'}</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            {isRegisterMode && (
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input
                  id="name"
                  type="text"
                  placeholder="Arjun Kumar"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>
            )}
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="arjun@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onKeyPress={handleKeyPress}
                required
              />
            </div>
            {error && <p className="text-sm font-medium text-destructive">{error}</p>}
            <Button
              type="submit"
              className="w-full bg-gradient-to-r from-primary to-accent text-primary-foreground shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-0.5"
              aria-label={isRegisterMode ? "Create your Pathfinder account" : "Login to your Pathfinder account"}
            >
              {isRegisterMode ? <UserPlus className="mr-2 h-5 w-5" /> : <LogIn className="mr-2 h-5 w-5" />}
              {isRegisterMode ? 'Register' : 'Login'}
            </Button>
          </form>
          <div className="my-4 flex items-center">
            <Separator className="flex-grow" />
            <span className="mx-4 text-xs text-muted-foreground uppercase">OR</span>
            <Separator className="flex-grow" />
          </div>
          <Button
            variant="outline"
            className="w-full hover:bg-accent/20 transition-all duration-300"
            onClick={handleGoogleLogin}
            aria-label="Continue with Google"
          >
            <svg className="mr-2 h-4 w-4" aria-hidden="true" focusable="false" data-prefix="fab" data-icon="google" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 488 512">
              <path fill="currentColor" d="M488 261.8C488 403.3 381.5 512 244 512 109.8 512 0 402.2 0 256S109.8 0 244 0c73 0 135.7 29.1 182.4 75.9l-68.8 67.7C314.1 106.9 282.4 89.2 244 89.2c-66.2 0-120 53.8-120 120s53.8 120 120 120c73.6 0 106.1-43.5 109.9-66.1H244v-85.8h236.1c2.4 12.7 3.9 26.1 3.9 40.5z"></path>
            </svg>
            Continue with Google
          </Button>

           <div className="mt-6 text-center">
                <Button variant="link" onClick={() => setIsRegisterMode(!isRegisterMode)} className="text-sm">
                    {isRegisterMode ? 'Already have an account? Login' : "Don't have an account? Register"}
                </Button>
            </div>
        </CardContent>
      </Card>
    </div>
  );
}
