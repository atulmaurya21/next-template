import { ReactNode } from 'react';
import { Metadata } from 'next';
import Header from './Header';

interface MainLayoutProps {
  children: ReactNode;
  title?: string;
}

export default function MainLayout({ children, title }: MainLayoutProps) {
  return (
    <>
      <title>{title}</title>
      <meta name="description" content="Customer Portal for MiFin VKYC" />
      <link rel="icon" href="/favicon.ico" />
      <div className="flex flex-col min-h-screen">
        <Header title={title} />
        <main className="flex-grow">{children}</main>
      </div>
    </>
  );
}
