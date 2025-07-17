"use client";

import { NextPage } from "next";
import Head from "next/head";

const VideoConsentStep1: NextPage = () => {
  return (
    <>
      <Head>
        <title>Video Consent Step 1</title>
      </Head>

      <div className="min-h-screen flex flex-col bg-gray-100">
        {/* Top Blue Section */}
        <div className="bg-blue-600 text-white px-6 py-10 relative rounded-b-[50%] md:rounded-b-[80px]">
          <div className="max-w-xl mx-auto">
            <div className="flex justify-between items-start mb-4">
              <p className="text-sm font-medium">Steps for Video Consent</p>
              <span className="text-sm font-semibold">1/3</span>
            </div>
            <p className="text-lg sm:text-xl font-semibold leading-snug">
              Make sure you are in bright<br />
              light with a plain background,<br />
              then adjust your face inside<br />
              the frame.
            </p>

            {/* Buttons */}
            <div className="mt-6 flex items-center gap-4">
              <button className="bg-white text-blue-600 font-medium px-5 py-2 rounded-full shadow hover:bg-gray-100 transition">
                Next
              </button>
              <button className="text-white underline text-sm hover:text-gray-200 transition">
                Skip
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Section with Image/Icon */}
        <div className="flex-grow flex items-center justify-center bg-white px-4 py-10">
          {/* Replace below div with an <Image /> or <img src=""> if you have actual image */}
          <div className="w-36 h-36 border-2 border-gray-300 rounded-full flex items-center justify-center">
            {/* Placeholder Icon (Face frame) */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-16 h-16 text-gray-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15 12a3 3 0 11-6 0 3 3 0 016 0zM4.5 12a8.25 8.25 0 1115 0 8.25 8.25 0 01-15 0z"
              />
            </svg>
          </div>
        </div>
      </div>
    </>
  );
};

export default VideoConsentStep1;
