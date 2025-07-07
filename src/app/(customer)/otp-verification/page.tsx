'use client'

import Link from "next/link";
import { useRef, useState } from "react";
import Button from '@qcVkyc/components/ui/newButton';

export default function OtpVerification() {
  const inputRefs = Array(4).fill(null).map(() => useRef<HTMLInputElement>(null));
  const [otp, setOtp] = useState<string[]>(Array(4).fill(''));

  const handleInput = (index: number) => {
    const currentInput = inputRefs[index].current;
    if (!currentInput) return;

    const value = currentInput.value;
    
    // Move to next input if current input is filled
    if (value && index < inputRefs.length - 1) {
      const nextInput = inputRefs[index + 1].current;
      if (nextInput) {
        nextInput.focus();
      }
    }
  };

  const handleBackspace = (index: number) => {
    const currentInput = inputRefs[index].current;
    if (!currentInput) return;

    // Move to previous input if current input is empty
    if (currentInput.value === '' && index > 0) {
      const prevInput = inputRefs[index - 1].current;
      if (prevInput) {
        prevInput.focus();
      }
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-[#F3F5FF] to-white px-4 py-8">
      <div className="w-full max-w-2xl">
        {/* OTP Form Section */}
        <div className="bg-white p-8 rounded-2xl shadow-lg border border-[#E5EAF2]">
          <div className="space-y-4">
            <div className="text-center">
              <p className="text-sm font-medium text-[#2F4CDD]">Almost there!</p>
              <h2 className="text-xl font-bold text-[#3E4954] mb-2">Enter OTP</h2>
              <p className="text-sm text-[#6B7280]">
                A 4 digit verification code is sent to your mobile number 63*** ***19 and email ankit**********@*****.com
              </p>
            </div>

            {/* OTP Input Container */}
            <div className="flex justify-center items-center">
              <div className="flex justify-between gap-4 max-w-sm">
                {[1, 2, 3, 4].map((n, index) => (
                  <div key={n} className="relative">
                    <input
                      ref={inputRefs[index]}
                      type="text"
                      maxLength={1}
                      className="w-14 h-14 text-center border-2 border-[#D6D6D6] rounded-lg text-2xl font-bold text-[#3E4954] focus:outline-none focus:border-[#2F4CDD] focus:ring-2 focus:ring-[#F3F5FF]"
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                        const value = e.target.value;
                        if (value && value.length === 1) {
                          handleInput(index);
                          setOtp(prev => {
                            const newOtp = [...prev];
                            newOtp[index] = value;
                            return newOtp;
                          });
                        }
                      }}
                      onKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) => {
                        if (e.key === 'Backspace' && e.currentTarget.value === '') {
                          handleBackspace(index);
                        }
                      }}
                      pattern="[0-9]"
                      inputMode="numeric"
                    />
                    <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-[#2F4CDD]/5 to-[#2F4CDD]/10 pointer-events-none opacity-0 focus-within:opacity-100 transition-opacity duration-200"></div>
                  </div>
                ))}
              </div>
            </div>

            {/* Resend and Call */}
            <div className="mt-6 text-center text-sm text-[#6B7280] space-y-2">
              <p className="inline-flex items-center gap-2">
                <span>Didn't receive the OTP?</span>
                <span className="text-[#2F4CDD] cursor-pointer underline hover:text-[#2F4CDD]/90">Resend</span>
              </p>
              <p className="inline-flex items-center gap-2">
                <span className="text-[#2F4CDD]">📞</span>
                <span className="text-[#2F4CDD] font-medium cursor-pointer hover:text-[#2F4CDD]/90">Get OTP on call</span>
              </p>
            </div>

            {/* Checkboxes */}
            <div className="mt-6 space-y-4 text-sm text-[#6B7280]">
              <label className="flex items-start gap-2">
                <input type="checkbox" className="mt-1 accent-[#2F4CDD]" />
                <span className="flex flex-col">
                  <span>I'm aware that suitability information has been collected from me and in person recommendation on purchase of life insurance product has been made.</span>
                  <a href="#" className="text-[#2F4CDD] text-sm hover:text-[#2F4CDD]/90">Read more</a>
                </span>
              </label>

              <label className="flex items-center gap-2">
                <input type="checkbox" className="accent-[#2F4CDD]" />
                <span className="flex flex-col">
                  <span>I/We agree to receive regular promotional updates / alerts from Axis Max Life Insurance from time to time</span>
                </span>
              </label>
            </div>

            {/* Submit Button */}
            <div className="mt-8 text-center">
              <Link 
                href="/success" 
                className="inline-block"
              >
                <Button
                  variant="primary"
                  size="lg"
                  className="w-full"
                >
                  Submit
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
