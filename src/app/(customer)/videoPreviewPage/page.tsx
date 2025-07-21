'use client';

import { useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { FaPlay, FaRedo, FaCheck, FaPause, FaTimes } from 'react-icons/fa';

export default function VideoReviewPage() {
  const router = useRouter();
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const handlePlayPause = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleRetake = () => {
    router.push('/video-capture');
  };

  const handleSubmit = () => {
    router.push('/verification-success');
  };

  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-between p-4">
      {/* Header */}
      <div className="w-full max-w-md text-center pt-6">
        <h1 className="text-xl font-semibold text-gray-800">Review your video</h1>
      </div>

      {/* Video Player */}
      <div className="w-full max-w-md flex-1 flex flex-col justify-center">
        <div className="relative bg-black rounded-2xl overflow-hidden aspect-[3/4] mb-6">
          <video
            ref={videoRef}
            src="/recorded-video.mp4"
            className="w-full h-full object-cover"
            onClick={handlePlayPause}
          />
          
          {/* Play/Pause Overlay */}
          {!isPlaying && (
            <div 
              className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-30 cursor-pointer"
              onClick={handlePlayPause}
            >
              <div className="bg-white bg-opacity-90 rounded-full p-4 hover:bg-opacity-100 transition-all">
                <FaPlay className="text-[#008CDB] text-2xl" />
              </div>
            </div>
          )}

          {/* Close Button */}
          <button 
            onClick={() => router.back()}
            className="absolute top-4 right-4 bg-black bg-opacity-50 text-white rounded-full p-2"
          >
            <FaTimes className="text-lg" />
          </button>
        </div>

        {/* Video Controls */}
        <div className="flex justify-between items-center px-2 mb-8">
          <div className="flex items-center gap-4">
            <button 
              onClick={handlePlayPause}
              className="text-[#008CDB] flex items-center gap-2 text-sm font-medium"
            >
              {isPlaying ? <FaPause /> : <FaPlay />}
              {isPlaying ? 'Pause' : 'Play'}
            </button>
            <span className="text-gray-300">|</span>
            <button 
              onClick={handleRetake}
              className="text-gray-600 flex items-center gap-2 text-sm font-medium"
            >
              <FaRedo /> Retake
            </button>
          </div>
          <span className="text-sm text-gray-500">00:30</span>
        </div>

        {/* Guidelines */}
        <div className="bg-blue-50 p-4 rounded-xl mb-6">
          <h3 className="text-sm font-medium text-gray-700 mb-3">Make sure your video:</h3>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start">
              <div className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center mr-2 mt-0.5 flex-shrink-0">
                <FaCheck className="text-green-500 text-xs" />
              </div>
              <span className="text-gray-600">Your face is clearly visible</span>
            </li>
            <li className="flex items-start">
              <div className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center mr-2 mt-0.5 flex-shrink-0">
                <FaCheck className="text-green-500 text-xs" />
              </div>
              <span className="text-gray-600">Audio is clear and audible</span>
            </li>
            <li className="flex items-start">
              <div className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center mr-2 mt-0.5 flex-shrink-0">
                <FaCheck className="text-green-500 text-xs" />
              </div>
              <span className="text-gray-600">Background is clean and professional</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="w-full max-w-md space-y-3 pb-6">
        <button
          onClick={handleSubmit}
          className="w-full bg-[#008CDB] text-white py-3 rounded-full font-medium text-sm shadow-md hover:bg-[#0073b3] transition-colors flex items-center justify-center gap-2"
        >
          <FaCheck /> Submit Video
        </button>
        <button
          onClick={handleRetake}
          className="w-full bg-white text-[#008CDB] border border-[#008CDB] py-3 rounded-full font-medium text-sm hover:bg-gray-50 transition-colors flex items-center justify-center gap-2"
        >
          <FaRedo /> Record Again
        </button>
      </div>
    </div>
  );
}
