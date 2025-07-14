'use client';

import React, { useRef, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Webcam from 'react-webcam';
import { Toaster } from 'react-hot-toast';
import Button from '@qcVkyc/components/ui/Buttons';

type VerificationStep = {
  id: number;
  instruction: string;
  action: 'center' | 'left' | 'right' | 'smile' | 'blink';
  completed: boolean;
  duration: number;
};

const LivenessCheck: React.FC = () => {
  const webcamRef = useRef<Webcam>(null);
  const [currentStep, setCurrentStep] = useState(0);
  const [countdown, setCountdown] = useState<number | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isVerified, setIsVerified] = useState(false);
  const router = useRouter();

  const [steps, setSteps] = useState<VerificationStep[]>([
    {
      id: 1,
      instruction:
        'Position your face in the center of the frame. Make sure your entire face is visible and well-lit.',
      action: 'center',
      completed: false,
      duration: 3,
    },
    {
      id: 2,
      instruction:
        'Please turn your head to the LEFT. Keep your face within the frame while turning.',
      action: 'left',
      completed: false,
      duration: 3,
    },
    {
      id: 3,
      instruction: 'Now, please turn your head to the RIGHT. Keep your movements slow and steady.',
      action: 'right',
      completed: false,
      duration: 3,
    },
    {
      id: 4,
      instruction: 'Great! Now please SMILE at the camera. Show those teeth!',
      action: 'smile',
      completed: false,
      duration: 2,
    },
    {
      id: 5,
      instruction:
        'Finally, please BLINK your eyes naturally. Keep your face still while blinking.',
      action: 'blink',
      completed: false,
      duration: 2,
    },
  ]);

  const currentAction = steps[currentStep]?.action || 'center';
  const currentInstruction = steps[currentStep]?.instruction || 'Verification complete';

  const checkAction = React.useCallback(() => {
    if (isVerified || isProcessing) return;

    const success = true; // Always succeed for demo

    if (success) {
      setIsProcessing(true);
      const currentDuration = steps[currentStep].duration;
      setCountdown(currentDuration);

      const timer = setInterval(() => {
        setCountdown((prev) => {
          if (prev && prev > 1) {
            return prev - 1;
          } else {
            clearInterval(timer);

            const updatedSteps = [...steps];
            updatedSteps[currentStep].completed = true;
            setSteps(updatedSteps);

            if (currentStep < steps.length - 1) {
              setCurrentStep((prevStep) => prevStep + 1);
              setCountdown(null);
              setIsProcessing(false);
            } else {
              setIsVerified(true);
              setCountdown(null);
              setIsProcessing(false);
            }

            return null;
          }
        });
      }, 1000);

      return () => clearInterval(timer);
    }
  }, [currentStep, isProcessing, isVerified, steps]);

  useEffect(() => {
    if (isVerified) return;

    const timer = setTimeout(() => {
      if (!isProcessing) {
        checkAction();
      }
    }, 2000);

    return () => clearTimeout(timer);
  }, [currentStep, isVerified, isProcessing, checkAction]);

  useEffect(() => {
    if (currentStep === 0 && !isProcessing) {
      const timer = setTimeout(() => {
        checkAction();
      }, 1000);

      return () => clearTimeout(timer);
    }
  }, [currentStep, isProcessing, checkAction]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 p-4">
      <Toaster position="top-center" />

      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg overflow-hidden">
        {/* Header */}
        <div className="bg-blue-600 text-white p-4 text-center">
          <h1 className="text-2xl font-bold">Liveness Verification</h1>
          <p className="text-blue-100 mt-1">
            Please follow the on-screen instructions carefully to complete the verification
          </p>
        </div>

        {/* Progress */}
        <div className="px-4 pt-4">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium text-gray-700">
              Step {currentStep + 1} of {steps.length}
            </span>
            <span className="text-sm font-medium text-blue-600">
              {Math.round((currentStep / steps.length) * 100)}% Complete
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-blue-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${(currentStep / steps.length) * 100}%` }}
            />
          </div>
        </div>

        {/* Instructions */}
        <div className="p-4 text-center">
          <div className="min-h-[48px] flex items-center justify-center">
            <p className="text-lg font-medium text-gray-800">{currentInstruction}</p>
          </div>

          {/* Webcam Feed */}
          <div className="relative w-full h-[300px] bg-black rounded-xl overflow-hidden my-4">
            <Webcam
              ref={webcamRef}
              className="w-full h-full object-cover"
              videoConstraints={{
                facingMode: 'user',
                width: { ideal: 1280 },
                height: { ideal: 720 },
              }}
              audio={false}
              screenshotFormat="image/jpeg"
            />

            {/* Face outline */}
            <div
              className="absolute top-1/2 left-1/2 w-48 h-48 border-4 border-blue-400 rounded-full pointer-events-none"
              style={{
                transform: `translate(-50%, -50%) ${
                  currentAction === 'left'
                    ? 'translateX(-20%) rotate(-30deg)'
                    : currentAction === 'right'
                    ? 'translateX(20%) rotate(30deg)'
                    : currentAction === 'smile'
                    ? 'scale(1.1)'
                    : currentAction === 'blink'
                    ? 'scale(0.9)'
                    : ''
                }`,
                transition: 'all 0.3s ease-in-out',
                boxShadow: '0 0 0 1000px rgba(0, 0, 0, 0.5)',
                zIndex: 10,
              }}
            >
              {isProcessing && countdown && (
                <div className="absolute -top-10 left-1/2 transform -translate-x-1/2 bg-black/70 text-white px-3 py-1 rounded-full text-sm">
                  {countdown}s
                </div>
              )}
            </div>

            {/* Action indicator */}
            <div className="absolute top-4 left-4 bg-black/60 text-white px-3 py-1 rounded-full text-sm">
              {steps[currentStep]?.action.toUpperCase() || 'READY'}
            </div>
          </div>

          {/* Step indicators */}
          <div className="flex justify-center space-x-2 mb-4">
            {steps.map((step, index) => (
              <div
                key={step.id}
                className={`h-2 rounded-full transition-all duration-300 ${
                  index < currentStep
                    ? 'bg-green-500 w-6'
                    : index === currentStep
                    ? 'bg-blue-600 w-8'
                    : 'bg-gray-200 w-2'
                }`}
              />
            ))}
          </div>

          <p className="text-sm text-gray-500">
            Ensure good lighting and keep your face clearly visible throughout the verification
          </p>
        </div>

        {/* Footer with Continue Button */}
        <div className="px-4 pb-6 text-center space-y-3">
          <Button
            onClick={() => router.push('/otp-verification')}
            disabled={!isVerified}
            className={`w-full font-medium py-2 px-4 rounded-lg transition-colors ${
              isVerified
                ? 'bg-blue-600 hover:bg-blue-700 text-white cursor-pointer'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
          >
            Continue to OTP Verification
          </Button>
          <p className="text-sm text-gray-500">
            {isVerified ? '' : 'Please complete all steps to continue'}
          </p>
        </div>
      </div>
    </div>
  );
};

export default LivenessCheck;
