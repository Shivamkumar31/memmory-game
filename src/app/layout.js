import { Metadata } from 'next';
import '@/styles/globals.css';

export const metadata = {
  title: 'Memory Card Game',
  description: 'A fun and interactive memory card matching game built with React and Next.js',
  viewport: 'width=device-width, initial-scale=1',
  keywords: ['memory game', 'card game', 'react', 'next.js'],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
