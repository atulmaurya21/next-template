'use client';

import { Toaster } from 'react-hot-toast';

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <Toaster 
        position="top-right"
        toastOptions={{
          duration: 3000,
          style: {
            background: '#34D399', 
            color: '#FFFFFF', 
            padding: '10px 16px',
            borderRadius: '12px', 
            fontSize: '13px',
            maxWidth: '380px',
            boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
            fontWeight: 500,
            lineHeight: '1.4',
            minHeight: 'auto',
            margin: '4px 0',
          },
          success: {
            style: {
              background: '#34D399', 
              color: '#FFFFFF',
              padding: '10px 16px',
              fontSize: '13px',
            },
            iconTheme: {
              primary: '#FFFFFF',
              secondary: '#34D399',
            },
          },
          error: {
            style: {
              background: '#F87171', 
              color: '#FFFFFF',
              padding: '10px 16px',
              fontSize: '13px',
            },
            iconTheme: {
              primary: '#FFFFFF',
              secondary: '#F87171',
            },
          },
        }}
      />
    </>
  );
}
