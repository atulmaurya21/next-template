'use client';

import React, { useRef, useEffect, useState } from 'react';
import Webcam from 'react-webcam';
import toast, { Toaster } from 'react-hot-toast';

const LivenessCheck: React.FC = () => {
  const webcamRef = useRef<Webcam>(null);
  const [countdown, setCountdown] = useState<number | null>(null);
  const [isCentered, setIsCentered] = useState(false);
  const [isVerified, setIsVerified] = useState(false);
  const [instruction, setInstruction] = useState('Position your face inside the circle');

  useEffect(() => {
    let interval: NodeJS.Timeout | undefined;
    if (isCentered && countdown !== null) {
      interval = setInterval(() => {
        setCountdown((prev) => {
          if (prev! > 1) {
            return prev! - 1;
          } else {
            clearInterval(interval!);
            setCountdown(null);
            setIsVerified(true);
            toast.success('Liveness verification completed!');
            return null;
          }
        });
      }, 1000);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isCentered, countdown]);

  const handleUserPosition = React.useCallback(() => {
    // Simulate face position check (replace with real logic)
    const randomCentered = Math.random() > 0.6;
    setIsCentered(randomCentered);

    if (isVerified) {
      setInstruction('Verification completed');
      return;
    }

    if (randomCentered) {
      setInstruction('Good, Hold still');
      if (countdown === null) setCountdown(5); // Adjust duration here
    } else {
      setInstruction('Position your face inside the circle');
      setCountdown(null);
    }
  }, [isVerified, countdown]);

  useEffect(() => {
    const interval = setInterval(handleUserPosition, 1000);
    return () => clearInterval(interval);
  }, [handleUserPosition]);

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-white p-4">
      <Toaster />
      <h1 className="text-2xl font-bold mb-2 text-center">Liveness Check</h1>
      <p className="text-sm text-gray-600 mb-4 text-center">{instruction}</p>

      <div className="relative w-[300px] h-[400px]">
        <Webcam
          ref={webcamRef}
          className="w-full h-full rounded-md object-cover"
          videoConstraints={{ facingMode: 'user' }}
        />
        <div
          className={`absolute top-[80px] left-1/2 -translate-x-1/2 border-4 rounded-full w-[200px] h-[200px] ${
            isCentered ? 'border-green-500' : 'border-red-500'
          }`}
        ></div>
        {isCentered && countdown !== null && (
          <div className="absolute top-4 left-1/2 transform -translate-x-1/2 bg-black bg-opacity-60 text-white px-4 py-1 rounded">
            Capturing... {countdown}
          </div>
        )}
      </div>
    </div>
  );
};

export default LivenessCheck;
