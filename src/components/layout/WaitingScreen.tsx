'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useSearchParams } from 'next/navigation';
import Loader from '@qcVkyc/components/shared/Loader';

interface WaitingScreenProps {
  redirectPath?: string;
  redirectDelay?: number;
  title?: string;
  message?: string;
}

export default function WaitingScreen({ 
  redirectPath = '/otp-verification', 
  redirectDelay = 3000,
  title = 'Loading...',
  message = 'Please wait while we prepare your verification session'
}: WaitingScreenProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const customRedirectPath = searchParams.get('redirect') || redirectPath;

  useEffect(() => {
    const timer = setTimeout(() => {
      router.push(customRedirectPath);
    }, redirectDelay);

    return () => clearTimeout(timer);
  }, [router, customRedirectPath, redirectDelay]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-gray-50 to-white px-4 py-12">
      <div className="flex flex-col items-center text-center">
        <div className="flex flex-col items-center gap-4">
          <Loader size="lg" />
          <div className="space-y-2">
            <h2 className="text-xl font-semibold text-[#2F4CDD]">{title}</h2>
            <p className="text-gray-600">{message}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
