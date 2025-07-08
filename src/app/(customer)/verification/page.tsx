'use client';
import Link from "next/link";
import { useState, useEffect, Suspense } from 'react';
import { useRouter } from 'next/navigation';
import WaitingScreen from '@qcVkyc/components/layout/WaitingScreen';
import Button from '@qcVkyc/components/ui/NewButton';

export default function Home() {
  const router = useRouter();
  const [showContent, setShowContent] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState('English');

  useEffect(() => {
    // Show waiting screen for 1 second
    const timer = setTimeout(() => {
      setShowContent(true);
    }, 1000);

    return () => clearTimeout(timer);
  }, [router]);

  if (!showContent) {
    return (
      <Suspense fallback={<div>Loading...</div>}>
        <WaitingScreen />
      </Suspense>
    );
  }

  const handleLanguageSelect = (lang: string) => {
    setSelectedLanguage(lang);
  };

  const handleNext = () => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('selectedLanguage', selectedLanguage);
    }
  };

  return (
    <div className="flex items-center justify-center h-full min-h-screen bg-white px-4">
      <div className="w-full max-w-md flex flex-col items-center text-center">
        {/* Greeting & Title */}
        <p className="text-color text-base">Hi Ankit Mishra</p>
        <h1 className="text-[22px] font-semibold text-color leading-snug mt-2">
          Welcome to <br />
          miFIN - vKYC <br />
          Proposal Verification
        </h1>

        {/* Language Selection */}
        <p className="mt-8 text-sm text-[#3E4954] font-medium">
          Please select your preferred language
        </p>

        <div className="grid grid-cols-3 gap-4 mt-4 w-full">
          {[
            "English", "हिंदी", "বাঙালি", "मराठী", "ਪੰਜਾਬੀ", "తెలుగు"
          ].map((lang, i) => (
            <button
              key={i}
              onClick={() => handleLanguageSelect(lang)}
              className={`py-2 px-4 rounded-md border text-sm font-medium ${
                lang === selectedLanguage
                  ? "bg-[#F3F5FF] text-[#2F4CDD] border-[#2F4CDD]"
                  : "bg-white text-[#3E4954] border-[#D6D6D6]"
              }`}
            >
              {lang}
            </button>
          ))}
        </div>

        <p className="mt-4 text-sm text-[#2F4CDD] hover:underline cursor-pointer">
          Other Languages --
        </p>

        <div className="mt-8 flex justify-center">
          <Link 
            href="/proposal-verification" 
            className="w-full max-w-md"
          >
            <Button
              variant="primary"
              size="lg"
              onClick={handleNext}
            >
              Next
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
