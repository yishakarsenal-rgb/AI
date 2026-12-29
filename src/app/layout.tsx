import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'AI Exam Prep — Chapters 1–4 Notes & 390 Practice Questions',
  description:
    'Artificial Intelligence study hub covering Chapters 1, 2, 3, and 4 with structured lecture notes, comparison tables, and 390 interactive practice & workout questions.',
  openGraph: {
    title: 'AI Exam Prep — Chapters 1–4 Notes & 390 Questions',
    description:
      'Study Intro to AI, Intelligent Agents, Problem Solving by Searching, and Propositional Logic with 30 T/F, 30 MCQ, 20 Fill-in-the-Blank, plus Calculation & Workout problems.',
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
      <body className="font-sans min-h-screen bg-white text-neutral-950 dark:bg-black dark:text-white transition-colors duration-150">
        {children}
      </body>
    </html>
  );
}
