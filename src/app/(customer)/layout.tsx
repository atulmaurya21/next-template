import Header from '@qcVkyc/components/layout/Header';
import { ReactNode } from 'react';

export default function CustomerLayout({
  children,
}: {
  children: ReactNode
}) {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header title="MiFin VKYC" />
      <main className="container mx-auto px-4 py-8">
        {children}
      </main>
    </div>
  );
}
