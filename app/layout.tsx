import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Monthly Task Calendar | 2026',
  description: 'A monthly task management calendar for 2026',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
