'use client';

import Link from 'next/link';
import { FaCamera, FaLock, FaClock, FaUser, FaArrowRight } from 'react-icons/fa6';

import Button from '@qcVkyc/components/ui/Buttons';

export default function ProposalVerification() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white">
      <div className="max-w-3xl mx-auto px-6 py-12">
        <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-8">
          <div className="space-y-8">
            <div className="text-center">
              <h1 className="text-2xl font-bold text-heading mb-2">Proposal Verification</h1>
              <p className="text-gray-600 text-sm mb-3">
                Complete your verification in 3 simple steps
              </p>
              <div className="flex items-center justify-center gap-2">
                <FaClock className="w-5 h-5 text-blue-600" />
                <span className="text-sm text-gray-600">This process will take 4–6 minutes</span>
              </div>
            </div>

            <div className="w-full h-0.5 bg-blue-100 rounded-full mb-8"></div>
          </div>

          {/* Steps */}
          <div className="space-y-8">
            {/* Step 1 */}
            <section className="flex items-start gap-8 mt-6">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-gray-100 border-2 border-gray-300 flex items-center justify-center">
                  <span className="text-gray-600 font-semibold">1</span>
                </div>
                <div className="w-0.5 h-20 bg-gray-200 rounded-full -mt-10"></div>
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-4">
                  <FaUser className="w-5 h-5 text-heading" />
                  <h3 className="font-semibold text-heading">Personal Information</h3>
                </div>
                <p className="mt-2.5 text-gray-600 text-sm">
                  Provide your personal details and identity verification
                </p>
              </div>
            </section>

            {/* Step 2 */}
            <section className="flex items-start gap-8">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-gray-100 border-2 border-gray-300 flex items-center justify-center">
                  <span className="text-gray-600 font-semibold">2</span>
                </div>
                <div className="w-0.5 h-20 bg-gray-200 rounded-full -mt-10"></div>
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-4">
                  <FaCamera className="w-5 h-5 text-gray-600" />
                  <h3 className="font-semibold text-gray-700">Photo Verification</h3>
                </div>
                <p className="mt-2.5 text-gray-600 text-sm">
                  Take a photo of your face for verification
                </p>
              </div>
            </section>

            {/* Step 3 */}
            <section className="flex items-start gap-8">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-gray-100 border-2 border-gray-300 flex items-center justify-center">
                  <span className="text-gray-600 font-semibold">3</span>
                </div>
                <div className="w-0.5 h-20 bg-gray-200 rounded-full -mt-10"></div>
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-4">
                  <FaLock className="w-5 h-5 text-gray-600" />
                  <h3 className="font-semibold text-gray-700">OTP Validation</h3>
                </div>
                <p className="mt-2.5 text-gray-600 text-sm">Validate your identity with OTP</p>
              </div>
            </section>
          </div>

          {/* Camera Access Notice */}
          <div className="mt-8 p-4 bg-gray-50 rounded-lg border border-gray-200">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center">
                <FaCamera className="w-4 h-4 text-gray-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">
                  Camera and microphone access required for photo verification
                </p>
              </div>
            </div>
          </div>

          {/* Start Button */}
          <div className="mt-8 flex justify-center w-full">
            <Link href="/questionare" className="inline-block">
              <Button variant="round" size="md" className="flex items-center justify-center gap-2">
                <span>Let&apos;s Start</span>
                <FaArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
