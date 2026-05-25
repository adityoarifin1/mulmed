import { getIronSession, SessionOptions } from 'iron-session';
import { cookies } from 'next/headers';

export type UserSession = {
  id: number;
  nama: string;
  username: string;
  email: string;
  role: 'admin' | 'user';
  foto?: string;
  bio?: string;
};

export type QuizSession = {
  questions: Array<{
    id: number;
    question: string;
    option_a: string;
    option_b: string;
    option_c: string;
    option_d: string;
    correct_answer: string;
    domain: string;
  }>;
  index: number;
  score: number;
  correct: number;
  wrong: number;
  startedAt: number;
};

export interface SessionData {
  user?: UserSession;
  quiz?: QuizSession;
}

const sessionOptions = {
  password: process.env.SESSION_PASSWORD || 'change-this-to-a-long-random-string-at-least-32-chars',
  cookieName: 'mpi-session',
  cookieOptions: {
    secure: process.env.NODE_ENV === 'production',
    httpOnly: true,
    sameSite: 'lax' as const,
    path: '/',
  },
};

export async function getSession() {
  const session = await getIronSession<SessionData>(cookies(), sessionOptions as SessionOptions);
  return session;
}
