import { redirect } from 'next/navigation';
import { getSession } from '@/lib/session';
import { QuizClient } from '@/components/quiz-client';

export default async function QuizPage() {
  const session = await getSession();

  if (!session.user) {
    redirect('/login');
  }

  return <QuizClient />;
}
