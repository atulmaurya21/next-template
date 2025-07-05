'use client';

import React, { useRef, useState } from 'react';
import Webcam from 'react-webcam';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { FaCheck, FaTimes, FaArrowRight } from 'react-icons/fa';
import Button from '@qcVkyc/components/ui/newButton';

const questions = [
  "I have agreed to pay Single premium of ₹50000* for _____ .",
  "It is recommended to add on a rider in this policy to get a waiver of all future premium in case of Critical illness or Disability as the life insured is a minor. Are you sure you wish to proceed without the rider?",
  "Will you be able to pay the premium for 5 years which is greater than 50% of your annual income?",
  "The opted product is different from recommended product as per need analysis. Do you wish to proceed?",
  "Do you confirm that all the information provided is accurate to the best of your knowledge?",
  "Are you aware of the policy's surrender charges in the first 5 years?",
  "Do you understand the terms and conditions of this policy?",
  "Have you been explained the benefits and exclusions of this policy?",
  "Do you wish to proceed without adding accidental rider coverage?",
  "Please provide any additional comments or concerns you may have:"
];

export default function SelfieCapturePage() {
  const webcamRef = useRef<Webcam>(null);
  const [imageSrc, setImageSrc] = useState<string | null>(null);
  const [capturedBlob, setCapturedBlob] = useState<string | null>(null);
  const [responses, setResponses] = useState<Record<number, string>>({});
  const router = useRouter();

  const capture = () => {
    const video = webcamRef.current?.video;
    if (!video) return;

    const canvas = document.createElement('canvas');
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const context = canvas.getContext('2d');
    if (context) {
      context.drawImage(video, 0, 0, canvas.width, canvas.height);
      const image = canvas.toDataURL('image/jpeg', 1.0);
      setImageSrc(image);
    }
  };

  const retake = () => setImageSrc(null);

  const confirm = () => {
    localStorage.setItem('capturedSelfie', imageSrc || '');
    router.push('/selfie-preview');
  };

  const handleResponse = (index: number, value: string) => {
    setResponses({ ...responses, [index]: value });
  };

  return (
    <div className="min-h-screen bg-white px-4 py-10">
      <div className="max-w-2xl mx-auto">
        <h2 className="text-xl font-semibold text-[#2F4CDD] mb-2">Please read the details below and provide your response</h2>

        <div className="mt-6 space-y-4">
          {questions.map((q, index) => (
            <div key={index} className="bg-gray-50 p-4 rounded-md border border-gray-200">
              <p className="mb-2 text-sm text-gray-800">{q}</p>
              {index === questions.length - 1 ? (
                <textarea
                  className="w-full p-2 border border-gray-300 rounded-md text-sm"
                  rows={4}
                  placeholder="Type your response here..."
                  onChange={(e) => handleResponse(index, e.target.value)}
                ></textarea>
              ) : (
                <div className="flex gap-4">
                  <Button
                    onClick={() => handleResponse(index, 'Yes')}
                    variant={responses[index] === 'Yes' ? 'primary' : 'outline'}
                    size="sm"
                    className="min-w-[80px]"
                  >
                    Yes
                  </Button>
                  <Button
                    onClick={() => handleResponse(index, 'No')}
                    variant={responses[index] === 'No' ? 'primary' : 'outline'}
                    size="sm"
                    className="min-w-[80px]"
                  >
                    No
                  </Button>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-8 flex justify-center">
          <Button
            onClick={() => router.push('/selfieScreen')}
            variant="primary"
            size="lg"
            rightIcon={<FaArrowRight />}
          >
            Confirm & Proceed
          </Button>
        </div>
      </div>
    </div>
  );
}
