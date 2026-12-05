import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'AI Midterm Prep — Chapters 1–3 Notes & 260 Practice Questions',
  description:
    'Comprehensive Artificial Intelligence midterm study platform featuring structured notes for Chapter 1 (Intro to AI), Chapter 2 (Intelligent Agents), and Chapter 3 (Solving Problems by Searching), plus 260 practice questions including 20 calculation & ordering problems.',
  openGraph: {
    title: 'AI Midterm Prep — Notes & 260 Practice Questions',
    description:
      'Study Chapters 1–3 with structured notes, comparison tables, worked search traces, and 260 exam questions including 20 calculation & ordering problems.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="font-sans min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100 transition-colors duration-200">
        {children}
      </body>
    </html>
  );
}
