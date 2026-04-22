import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Nexus — Build Faster, Ship Smarter',
  description: 'The modern platform to design, build, and launch your next big idea. Trusted by thousands of teams worldwide.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
