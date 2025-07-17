'use client';

import { NextPage } from 'next';
import Head from 'next/head';
import { useState } from 'react';
import Button from '@qcVkyc/components/ui/Buttons';

const AutoDebit: NextPage = () => {
  const [isChecked, setIsChecked] = useState(false);

  return (
    <>
      <div className="min-h-screen bg-gray-50 p-4">
        <div className="max-w-3xl mx-auto bg-white rounded-lg shadow-sm p-6">
          <div className="border-t-4 border-foreground rounded-b-lg bg-white p-6 shadow-sm">
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-1">Auto debit confirmation</h3>
              <p className="text-sm text-gray-500 mb-6">Please review your bank details</p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-gray-800 mb-6">
                <div>
                  <p className="font-medium text-gray-900">Account Holder Name</p>
                  <p>Test</p>
                </div>
                <div>
                  <p className="font-medium text-gray-900">Frequency of Payment</p>
                  <p>
                    ADHOCA and
                    <br />
                    when presented
                  </p>
                </div>

                <div>
                  <p className="font-medium text-gray-900">Amount to be paid</p>
                  <p>₹ 563473</p>
                </div>
                <div>
                  <p className="font-medium text-gray-900">Account Number</p>
                  <p>77778888CC009</p>
                </div>

                <div>
                  <p className="font-medium text-gray-900">Start Date</p>
                  <p>02.06.2025</p>
                </div>
                <div>
                  <p className="font-medium text-gray-900">End Date</p>
                  <p>16.02.2025</p>
                </div>

                <div>
                  <p className="font-medium text-gray-900">Debit Mandate</p>
                  <p>₹ 20000</p>
                </div>
              </div>

              <p className="text-xs text-gray-600 mt-6 mb-6 leading-relaxed">
                Mandate will be valid until all due premiums are received only as per policy
                contract. *Please Note: A higher value of debit mandate amount shall not be
                exercised only if there is an increase in premium due to changes in taxes,
                outstanding dues or change in frequency of premium payment.
              </p>

              <div className="grid grid-cols-[auto,1fr] items-start gap-3 mb-6">
                <input
                  type="checkbox"
                  id="authorize"
                  checked={isChecked}
                  onChange={() => setIsChecked(!isChecked)}
                  className="h-4 w-4 mt-1 text-red-700 border-none box-shadow-none rounded focus:outline-none focus:ring-0"
                />

                <label
                  htmlFor="authorize"
                  className="text-sm text-gray-700 leading-snug cursor-pointer"
                >
                  I authorize Axis Max Life Insurance to auto debit recurring premium payments using
                  this payment method.
                </label>
              </div>

              <div className="flex justify-center">
                <Button
                  variant="primary"
                  size="lg"
                  disabled={!isChecked}
                  className={`font-medium py-2 px-8 rounded-lg transition-colors ${
                    isChecked
                      ? 'bg-blue-600 hover:bg-blue-700 text-white cursor-pointer'
                      : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  }`}
                >
                  Confirm & Proceed
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default AutoDebit;
