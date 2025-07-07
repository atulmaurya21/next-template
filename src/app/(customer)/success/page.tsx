// app/success/page.tsx

import Image from "next/image";

export default function SuccessPage() {
  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-start pt-10 px-4">
      {/* Success Content */}
      <div className="flex flex-col items-center text-center mt-10">
        <span className="text-green-500 text-7xl mb-6">✓</span>
        <h2 className="text-xl font-semibold text-[#3E4954] mb-2">
          Your policy verification is <br /> successfully completed.
        </h2>
        <p className="text-sm text-[#6B7280] mt-2">
          You can close this page, we will keep <br />
          you posted on the next steps.
        </p>
      </div>

      {/* Close Button */}
      <button className="mt-10 px-8 py-3 rounded-full text-[#6B1D48] bg-[#FCECF2] hover:bg-[#f9e1ec] font-semibold text-sm">
        Close this page
      </button>
    </div>
  );
}
