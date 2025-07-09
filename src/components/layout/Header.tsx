'use client';

import Link from 'next/link';

import Image from 'next/image';

interface HeaderProps {
  title?: string;
}

const Header = ({ title }: HeaderProps) => {
  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 justify-between items-center">
          <div className="flex items-center">
            <Link href="/" className="flex items-center gap-2">
              <Image
                src="/assets/icons/logo-blue.png"
                alt="MiFin VKYC Logo"
                width={150}
                height={40}
                className="object-contain"
              />
              <span className="text-[var(--color-heading)] text-base font-semibold tracking-tight">
                {title}
              </span>
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
