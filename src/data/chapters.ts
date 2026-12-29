import { ChapterId } from './questions';
import { chapters1And2 } from './chapters-1-2';
import { chapters3And4 } from './chapters-3-4';

export interface ChapterTable {
  caption?: string;
  headers: string[];
  rows: string[][];
}

export interface TimelineItem {
  period: string;
  title: string;
  detail: string;
}

export interface ChapterSection {
  id: string;
  title: string;
  summary: string;
  blocks: {
    heading?: string;
    points: string[];
  }[];
  tables?: ChapterTable[];
  timeline?: TimelineItem[];
  codeSnippet?: {
    title: string;
    code: string;
  };
  keyTakeaways: string[];
}

export interface ChapterContent {
  id: ChapterId;
  numberLabel: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  instructorNote: string;
  estimatedReadMinutes: number;
  hasCalculations: boolean;
  sections: ChapterSection[];
}

export const chapters: ChapterContent[] = [...chapters1And2, ...chapters3And4];
