'use client';

export default function LinkExpiredPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-gray-50 to-white px-4 py-12">
      <div className="bg-white border border-gray-200 rounded-xl shadow-lg max-w-md w-full p-8 text-center">
        {/* Expired Icon */}
        <div className="flex items-center justify-center mb-6">
          <svg
            className="w-12 h-12 text-red-500"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 8v4m0 4h.01m-6.938 4h13.856c1.054 0 1.938-.816 1.993-1.87L21 18V6c0-1.054-.816-1.938-1.87-1.993L18 4H6c-1.054 0-1.938.816-1.993 1.87L4 6v12c0 1.054.816 1.938 1.87 1.993L6 20z"
            />
          </svg>
        </div>

        {/* Headline */}
        <h2 className="text-xl font-semibold text-heading mb-2">Link Expired</h2>
        <p className="text-sm text-[#3E4954]">
          This verification link has expired or is no longer valid.
        </p>
      </div>
    </div>
  );
}
