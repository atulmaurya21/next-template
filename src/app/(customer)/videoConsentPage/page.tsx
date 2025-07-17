'use client';

import React from 'react';

export default function ProposalVerification() {
  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center p-6">
      <div className="w-full max-w-4xl mt-6 bg-gray-800 rounded-lg shadow-lg overflow-hidden flex flex-col md:flex-row">
        <div className="flex-1 p-6 text-sm md:text-base leading-relaxed">
          <p>
            I proposer <strong>Rakshit</strong> confirm that I am purchasing Life Insurance policy. I understand this policy is not a Fixed Deposit or Mutual Fund & policy has not been taken in lieu of Loan, Locker or Banking product.
            <br />
            My current occupation is <span className="underline">______</span> and I need to pay premium for Rs <strong>50000</strong> every Year for <strong>5 years</strong>.
            <br />
            I confirm that details in proposal form are correct and all terms and conditions in policy are explained and understood by me & Life Insured in policy.
          </p>

          <p className="text-xs mt-4 text-gray-400">00:02</p>
        </div>
      </div>
    </div>
  );
}
