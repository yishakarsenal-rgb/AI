import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'AI Midterm Prep — Chapter 1 & 2 Notes & 160 Practice Questions',
  description:
    'Comprehensive Artificial Intelligence midterm study platform featuring structured notes for Chapter 1 (Intro to AI) & Chapter 2 (Intelligent Agents), plus 160 practice questions (30 T/F, 40 MCQ, 10 Fill-in-the-Blank per chapter).',
  openGraph: {
    title: 'AI Midterm Prep — Notes & 160 Practice Questions',
    description:
      'Study Chapter 1 (Introduction to AI) and Chapter 2 (Intelligent Agents) with structured notes, comparison tables, and 80 exam questions per chapter.',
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
