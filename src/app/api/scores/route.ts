import { NextRequest, NextResponse } from 'next/server';
import pool from '@/lib/db';
import { getSession } from '@/lib/session';

export async function POST(request: NextRequest) {
  const session = await getSession();

  if (!session.user) {
    return NextResponse.json({ error: 'User tidak terautentikasi.' }, { status: 401 });
  }

  const { score, correct_answers, wrong_answers, completion_time } = await request.json();

  await pool.execute(
    'INSERT INTO scores (user_id, score, correct_answers, wrong_answers, completion_time) VALUES ($1, $2, $3, $4, $5)',
    [session.user.id, Number(score || 0), Number(correct_answers || 0), Number(wrong_answers || 0), String(completion_time || '0:00')]
  );

  session.quiz = undefined;
  await session.save();

  return NextResponse.json({ success: true });
}
