'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import Button from '@qcVkyc/components/ui/Buttons';
import { Input } from '@qcVkyc/components/ui/TextField';
import { Label } from '@qcVkyc/components/ui/LabelComponent';
import { Checkbox } from '@qcVkyc/components/ui/TickBox';
import { Eye, EyeOff } from 'lucide-react';
import Image from 'next/image';
import Card, { CardContent, CardHeader } from '@qcVkyc/components/ui/Cards';
import { showErrorToast, showSuccessToast } from '@qcVkyc/utils/toast';
import { authService } from '@qcVkyc/services/admin';
import { useRouter } from 'next/navigation';
import { SubmitHandler } from 'react-hook-form';

// Define validation schema
const loginSchema = z.object({
  username: z.string()
    .min(3, { message: 'Username must be at least 3 characters' })
    .max(50, { message: 'Username must be less than 50 characters' })
    .regex(/^[a-zA-Z0-9_]+$/, { 
      message: 'Username can only contain letters, numbers, and underscores' 
    }),
  password: z.string()
    .min(5, { message: 'Password must be at least 5 characters' }),
    // .max(50, { message: 'Password must be less than 50 characters' }),
    // .regex(/[A-Z]/, { message: 'Must contain at least one uppercase letter' })
    // .regex(/[a-z]/, { message: 'Must contain at least one lowercase letter' })
    // .regex(/[0-9]/, { message: 'Must contain at least one number' }),
    // .regex(/[^A-Za-z0-9]/, { message: 'Must contain at least one special character' }),
  rememberMe: z.boolean().optional()
});

type LoginFormValues = z.infer<typeof loginSchema>;

import { useEffect } from 'react';

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [apiError, setApiError] = useState('');
  const router = useRouter();
  

  const {
    register,
    handleSubmit,
    formState: { errors },
    setError: setFormError,
    reset
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      username: '',
      password: '',
      rememberMe: false
    }
  });

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const message = sessionStorage.getItem('loginSuccessMessage');
      if (message) {
        showSuccessToast(message);
        sessionStorage.removeItem('loginSuccessMessage');
      }
    }
  }, []);

  const onSubmit: SubmitHandler<LoginFormValues> = async (data) => {
    setApiError('');
    setIsLoading(true);

    try {
      const response = await authService.login({
        username: data.username.trim(),
        password: data.password
      });

      if (!response || !response.success) {
        throw new Error(response?.message || 'Login failed. Please try again.');
      }

      if (response.data?.accessToken) {
        const { user } = response.data;
        
        // Store user data
        localStorage.setItem('user', JSON.stringify({
          id: user.id,
          username: user.username,
          email: user.email,
          roles: user.roles
        }));
        
        localStorage.setItem('userName', user.username);
        
        if (data.rememberMe) {
          localStorage.setItem('rememberMe', 'true');
        } else {
          localStorage.removeItem('rememberMe');
        }
        
        showSuccessToast(response.message || 'Login successful');
        router.push('/dashboard');
      } else {
        throw new Error('Invalid response from server');
      }
    } catch (error: any) {
      console.error('Login error:', error);
      
      let errorMessage = 'Login failed. Please check your credentials and try again.';
      
      if (error.response?.data?.message) {
        errorMessage = error.response.data.message;
      } else if (error.message) {
        errorMessage = error.message;
      }
      
      setApiError(errorMessage);
      showErrorToast(errorMessage);
      reset({ password: '' }); // Clear password field on error
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      {/* Header */}
      <div className="absolute top-6 left-6">
        <Link href="/" className="flex items-center">
          <Image
            src="/assets/icons/logo-blue.png"
            alt="Qualtech Logo"
            width={120}
            height={32}
            className="h-8 w-auto"
          />
        </Link>
      </div>

      <Card className="w-full max-w-md">
        <CardHeader className="text-center pb-6">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Welcome Back</h1>
          <p className="text-gray-600">Sign in to access your account</p>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            {apiError && (
              <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-md text-sm">
                {apiError}
              </div>
            )}

            <div className="space-y-2">
              <Label htmlFor="username">Username</Label>
              <div className="relative">
                <Input
                  id="username"
                  type="text"
                  placeholder="Enter your username"
                  disabled={isLoading}
                  {...register('username')}
                  className={errors.username ? 'border-red-500' : ''}
                />
                {errors.username && (
                  <p className="mt-1 text-sm text-red-600">{errors.username.message}</p>
                )}
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter your password"
                  disabled={isLoading}
                  {...register('password')}
                  className={errors.password ? 'border-red-500' : ''}
                />
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent border-0"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4 text-gray-500" />
                  ) : (
                    <Eye className="h-4 w-4 text-gray-500" />
                  )}
                </Button>
                {errors.password && (
                  <div className="mt-1 space-y-1">
                    {errors.password.message && (
                      <p className="text-sm text-red-600">{errors.password.message}</p>
                    )}
                  </div>
                )}
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <Checkbox
                  id="rememberMe"
                  {...register('rememberMe')}
                  className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary"
                />
                <Label htmlFor="rememberMe" className="ml-2 block text-sm text-gray-700">
                  Remember me
                </Label>
              </div>
              <div className="text-sm">
                <Link href="/forgot-password" className="font-medium text-primary hover:text-primary/80">
                  Forgot password?
                </Link>
              </div>
            </div>

            <div>
              <Button
                type="submit"
                className="w-full justify-center"
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Signing in...
                  </>
                ) : (
                  'Sign in'
                )}
              </Button>
            </div>
          </form>

          <div className="mt-6">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="bg-white px-2 text-gray-500">
                  Don't have an account?
                </span>
              </div>
            </div>

            <div className="mt-6">
              <Link
                href="/register"
                className="flex w-full justify-center rounded-md border border-gray-300 bg-white py-2 px-4 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50"
              >
                Create new account
              </Link>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
