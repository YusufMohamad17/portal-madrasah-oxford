export type ActiveView = 
  | "home" 
  | "akademik" 
  | "kurikulum" 
  | "ppdb" 
  | "koreksi" 
  | "about" 
  | "pengumuman" 
  | "event" 
  | "guide"
  | "admin";

export interface SchoolNews {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  category: "akademik" | "ppdb" | "pengumuman" | "umum";
  date: string;
  imageUrl?: string;
  author: string;
  isPinned?: boolean;
}

export interface SchoolEvent {
  id: string;
  title: string;
  description: string;
  date: string;
  time: string;
  location: string;
  category: "akademik" | "sosial" | "keagamaan" | "ekskul";
  organizer: string;
  registrationLink?: string;
}

export interface Teacher {
  id: string;
  name: string;
  role: string;
  subject: string;
  education: string;
  avatarUrl: string;
}

export interface AlumniProfile {
  id: string;
  name: string;
  graduationYear: string;
  currentProfession: string;
  testimony: string;
  avatarUrl: string;
}

export interface ScheduleItem {
  time: string;
  subject: string;
  teacher: string;
  room: string;
}

export interface ScheduleDay {
  day: string;
  items: ScheduleItem[];
}

export interface AnswerKey {
  questionNumber: number;
  correctAnswer: string;
  weight?: number;
}

export interface StudentAnswer {
  questionNumber: number;
  studentValue: string;
}

export interface CorrectionResult {
  score: number;
  totalQuestions: number;
  correctCount: number;
  incorrectCount: number;
  details: {
    questionNumber: number;
    correctAnswer: string;
    studentAnswer: string;
    isCorrect: boolean;
    pointsEarned: number;
  }[];
}
