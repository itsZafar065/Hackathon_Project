// src/app/layout.tsx
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

// Context File ka import: src/app se src/context tak jaane ke liye
import { AuthProvider } from '../context/AuthContext'; 

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'PitchCraft AI',
  description: 'AI-powered pitch generator for hackathons.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        {/* AuthProvider se poore app ko wrap kar diya */}
        <AuthProvider> 
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}