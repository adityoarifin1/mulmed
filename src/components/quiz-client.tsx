'use client';

import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';

interface QuestionPayload {
  id: number;
  question: string;
  options: Record<string, string>;
  domain: string;
  currentIndex: number;
  total: number;
}

export function QuizClient() {
  const router = useRouter();
  const [question, setQuestion] = useState<QuestionPayload | null>(null);
  const [score, setScore] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [wrong, setWrong] = useState(0);
  const [timer, setTimer] = useState(420);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [locked, setLocked] = useState(false);
  const startedRef = useRef(false);

  async function startQuiz() {
    setLoading(true);
    setError('');
    setMessage('');

    const response = await fetch('/api/quiz', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'start' }),
    });

    const data = await response.json();
    setLoading(false);

    if (!response.ok) {
      setError(data.error || 'Gagal memulai kuis.');
      return;
    }

    setQuestion(data.question);
    setScore(0);
    setCorrect(0);
    setWrong(0);
    setTimer(420);
    setLocked(false);
    startedRef.current = true;
  }

  async function saveResult(finalScore: number, finalCorrect: number, finalWrong: number) {
    const completionTime = `${Math.max(0, 7 - Math.floor(timer / 60))}:${String(timer % 60).padStart(2, '0')}`;
    const response = await fetch('/api/scores', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        score: finalScore,
        correct_answers: finalCorrect,
        wrong_answers: finalWrong,
        completion_time: completionTime,
      }),
    });

    if (!response.ok) {
      setError('Gagal menyimpan skor.');
      return;
    }

    router.push('/result');
  }

  async function submitAnswer(answer: string) {
    setLocked(true);
    const response = await fetch('/api/quiz', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'answer', answer }),
    });

    const data = await response.json();

    if (!response.ok) {
      setError(data.error || 'Gagal memproses jawaban.');
      setLocked(false);
      return;
    }

    setScore(data.score);

    if (data.done) {
      setCorrect(data.correct ?? correct);
      setWrong(data.wrong ?? wrong);
      setMessage('Kuis selesai!');
      await saveResult(data.score, data.correct ?? correct, data.wrong ?? wrong);
      return;
    }

    setQuestion(data.question);
    setLocked(false);
  }

  useEffect(() => {
    if (!startedRef.current) {
      void startQuiz();
    }
  }, []);

  useEffect(() => {
    if (!startedRef.current) {
      return;
    }

    const interval = setInterval(() => {
      setTimer((previous) => {
        if (previous <= 1) {
          clearInterval(interval);
          void saveResult(score, correct, wrong);
          return 0;
        }
        return previous - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [score, correct, wrong]);

  const minutes = String(Math.floor(timer / 60)).padStart(2, '0');
  const seconds = String(timer % 60).padStart(2, '0');

  return (
    <div className="card" style={{ marginTop: '1.5rem', padding: '1.4rem' }}>
      {error ? <div className="alert error">{error}</div> : null}
      {message ? <div className="alert success">{message}</div> : null}

      <div className="flex-between">
        <div>
          <p className="badge">Tantangan Umum</p>
          <h1 style={{ marginBottom: '0.4rem' }}>Kuis Pengetahuan Umum</h1>
          <p className="muted">10 soal acak, timer 7 menit, skor otomatis.</p>
        </div>
        <div>
          <p className="muted">Waktu tersisa</p>
          <h2>{minutes}:{seconds}</h2>
        </div>
      </div>

      <div style={{ marginTop: '1rem' }}>
        <p className="badge">{question?.currentIndex || 0}/{question?.total || 10}</p>
        <p className="badge" style={{ marginLeft: '0.5rem' }}>{question?.domain || 'Memuat domain...'}</p>
      </div>

      {loading ? <p className="muted">Memuat soal...</p> : null}

      {question ? (
        <>
          <h2 style={{ marginTop: '1rem' }}>{question.question}</h2>
          <div style={{ marginTop: '1rem' }}>
            {Object.entries(question.options).map(([key, value]) => (
              <button
                key={key}
                type="button"
                className="question-option"
                onClick={() => submitAnswer(key)}
                disabled={locked}
              >
                {key}. {value}
              </button>
            ))}
          </div>
        </>
      ) : null}

      <div className="flex-between" style={{ marginTop: '1.5rem' }}>
        <div>
          <p className="muted">Skor saat ini</p>
          <strong>{score}</strong>
        </div>
        <button className="btn btn-secondary" onClick={() => startQuiz()}>Ulang Kuis</button>
      </div>
    </div>
  );
}
