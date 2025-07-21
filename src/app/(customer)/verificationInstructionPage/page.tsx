"use client";

import NewButton from "@qcVkyc/components/ui/Buttons";
import { NextPage } from "next";
import Head from "next/head";
import Image from 'next/image';

const VideoConsentStep1: NextPage = () => {
  return (
    <>
      <Head>
        <title>Video Consent Step 1</title>
      </Head>

      <div className="min-h-screen flex flex-col bg-gray-100">
        {/* Top Blue Section */}
        <div className="bg-[#3798c7] text-white px-6 py-10 relative rounded-b-[50%] md:rounded-b-[80px]">
          <div className="max-w-xl mx-auto">
            <div className="flex justify-between items-start mb-4">
              <p className="text-sm font-medium">Steps for Video Consent</p>
              <span className="text-sm font-semibold">1/3</span>
            </div>
            <p className="text-lg sm:text-xl font-semibold leading-snug">
              Make sure you are in bright
              <br />
              light with a plain background,
              <br />
              then adjust your face inside
              <br />
              the frame.
            </p>

            {/* Buttons */}
            <div className="mt-6 flex items-center gap-4">
            <button className="text-white bg-whiteunderline text-sm hover:text-gray-200 transition">
                NEXT
              </button>
              <button className="text-white underline text-sm hover:text-gray-200 transition">
                Skip
              </button>
            </div>
          </div>
        </div>

        <div className="flex-grow flex items-center justify-center bg-white px-4 py-10">
          <div className="w-36 h-36 rounded-full flex items-center justify-center">
          <Image
            src="/assets/images/profile.jpg"
            alt="Profile"
            className="rounded-lg shadow-xl w-full h-auto"
            width={800}
            height={400}
          />
          </div>
        </div>
      </div>
    </>
  );
};

export default VideoConsentStep1;
