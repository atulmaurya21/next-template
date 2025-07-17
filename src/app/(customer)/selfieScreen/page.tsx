'use client';

import React, { useRef, useState, useEffect } from 'react';
import Webcam from 'react-webcam';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { FaCheck, FaTimes, FaArrowRight } from 'react-icons/fa';
import Button from '@qcVkyc/components/ui/Buttons';
import WaitingScreen from '@qcVkyc/components/layout/WaitingScreen';

export default function SelfieCapturePage() {
  const webcamRef = useRef<Webcam>(null);
  const [imageSrc, setImageSrc] = useState<string | null>(null);
  const [borderColor, setBorderColor] = useState<'green' | 'red'>('red');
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
    router.push('/liveliness');
  };

  useEffect(() => {
    const interval = setInterval(() => {
      const video = webcamRef.current?.video;
      // Check if video exists and has valid dimensions
      if (!video || video.videoWidth === 0 || video.videoHeight === 0) return;

      const canvas = document.createElement('canvas');
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;

      // Ensure dimensions are valid
      if (canvas.width === 0 || canvas.height === 0) return;

      const context = canvas.getContext('2d');
      if (context) {
        try {
          context.drawImage(video, 0, 0, canvas.width, canvas.height);

          // Ensure we're not trying to get image data outside the canvas bounds
          const x = Math.max(0, Math.floor(canvas.width / 3));
          const y = Math.max(0, Math.floor(canvas.height / 3));
          const width = Math.min(canvas.width - x, Math.floor(canvas.width / 3));
          const height = Math.min(canvas.height - y, Math.floor(canvas.height / 3));

          if (width <= 0 || height <= 0) return;

          const imageData = context.getImageData(x, y, width, height);

          const avgBrightness =
            imageData.data.reduce((sum, value, index) => {
              if ((index + 1) % 4 === 0) return sum; // skip alpha
              return sum + value;
            }, 0) /
            ((imageData.data.length / 4) * 3);

          setBorderColor(avgBrightness > 80 ? 'green' : 'red');
        } catch (error) {
          console.error('Error processing video frame:', error);
        }
      }
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center px-4 py-10">
      <h2 className="text-xl font-semibold text-[#2F4CDD] mb-2">Look&apos;s good?</h2>
      <p className="text-sm text-gray-600 mb-6">Center your face and tap the check icon</p>

      {/* Selfie Circle */}
      <div
        className={`w-44 h-44 rounded-full border-[4px] overflow-hidden shadow-lg mb-6 ${
          borderColor === 'green' ? 'border-green-500' : 'border-red-500'
        }`}
      >
        {!imageSrc ? (
          <Webcam
            ref={webcamRef}
            screenshotFormat="image/jpeg"
            videoConstraints={{ facingMode: 'user' }}
            className="w-full h-full object-cover"
          />
        ) : (
          <Image
            src={imageSrc}
            alt="Captured Selfie"
            width={200}
            height={200}
            className="object-cover w-full h-full"
          />
        )}
      </div>

      {/* Camera Controls */}
      <div className="flex gap-6 mb-8">
        <button
          onClick={imageSrc ? retake : capture}
          className="w-14 h-14 bg-red-500 hover:bg-red-600 rounded-full flex items-center justify-center transition-colors"
          aria-label={imageSrc ? 'Retake' : 'Capture'}
        >
          <FaTimes className="text-white text-xl" />
        </button>
        <button
          onClick={imageSrc ? confirm : capture}
          className="w-14 h-14 bg-green-500 hover:bg-green-600 rounded-full flex items-center justify-center transition-colors"
          aria-label={imageSrc ? 'Confirm' : 'Capture'}
        >
          <FaCheck className="text-white text-xl" />
        </button>
      </div>

      {/* Confirm Button - Only shown after capturing */}
      {imageSrc && (
        <div className="w-full max-w-xs">
          <Button
            onClick={confirm}
            variant="primary"
            size="sm"
            className="w-full"
            rightIcon={<FaArrowRight />}
          >
            Confirm
          </Button>
        </div>
      )}
    </div>
  );
}
