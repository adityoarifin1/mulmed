import { NextRequest, NextResponse } from 'next/server';
import pool from '@/lib/db';
import { getSession } from '@/lib/session';
import { buildQuestionPayload, classifyDomain, normalizeCorrectAnswer } from '@/lib/quiz';

export async function POST(request: NextRequest) {
  const session = await getSession();

  if (!session.user) {
    return NextResponse.json({ error: 'User tidak terautentikasi.' }, { status: 401 });
  }

  const { action, answer } = await request.json();

  if (action === 'start') {
    const [rows] = await pool.execute('SELECT * FROM questions ORDER BY RANDOM() LIMIT 10');
    const questions = (Array.isArray(rows) ? rows : []).map((question: any) => ({
      ...question,
      correct_answer: normalizeCorrectAnswer(question),
      domain: classifyDomain(question),
    }));

    if (!questions.length) {
      return NextResponse.json({ error: 'Soal tidak tersedia.' }, { status: 404 });
    }

    session.quiz = {
      questions,
      index: 0,
      score: 0,
      correct: 0,
      wrong: 0,
      startedAt: Date.now(),
    };
    await session.save();

    return NextResponse.json({ question: buildQuestionPayload(questions[0], 0, questions.length) });
  }

  if (action === 'answer') {
    if (!session.quiz) {
      return NextResponse.json({ error: 'Quiz belum dimulai.' }, { status: 400 });
    }

    const currentQuestion = session.quiz.questions[session.quiz.index];
    const isCorrect = String(answer || '').toUpperCase() === normalizeCorrectAnswer(currentQuestion);

    if (isCorrect) {
      session.quiz.score += 10;
      session.quiz.correct += 1;
    } else {
      session.quiz.wrong += 1;
    }

    session.quiz.index += 1;

    if (session.quiz.index >= session.quiz.questions.length) {
      await session.save();
      return NextResponse.json({ done: true, score: session.quiz.score, correct: session.quiz.correct, wrong: session.quiz.wrong });
    }

    const nextQuestion = session.quiz.questions[session.quiz.index];
    await session.save();

    return NextResponse.json({
      done: false,
      score: session.quiz.score,
      correct: isCorrect,
      question: buildQuestionPayload(nextQuestion, session.quiz.index, session.quiz.questions.length),
    });
  }

  return NextResponse.json({ error: 'Aksi tidak valid.' }, { status: 400 });
}
