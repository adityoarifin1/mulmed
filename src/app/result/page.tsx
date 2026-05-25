import { redirect } from 'next/navigation';
import pool from '@/lib/db';
import { getSession } from '@/lib/session';

export default async function ResultPage() {
  const session = await getSession();

  if (!session.user) {
    redirect('/login');
  }

  const [rows] = await pool.execute(
    'SELECT * FROM scores WHERE user_id = $1 ORDER BY created_at DESC LIMIT 1',
    [session.user.id]
  );

  const result = Array.isArray(rows) ? rows[0] as any : null;

  if (!result) {
    redirect('/dashboard');
  }

  const grade = Number(result.score) >= 90 ? 'Sangat Baik' : Number(result.score) >= 80 ? 'Baik' : Number(result.score) >= 70 ? 'Cukup' : 'Belajar Lagi';

  return (
    <div className="card" style={{ marginTop: '1.5rem', padding: '1.4rem' }}>
      <h1>Hasil Kuis</h1>
      <p className="muted">Ringkasan terakhir untuk {session.user.nama}.</p>
      <div className="grid cols-3" style={{ marginTop: '1rem' }}>
        <div className="stat-card"><p className="muted">Skor</p><h2>{result.score}</h2></div>
        <div className="stat-card"><p className="muted">Benar</p><h2>{result.correct_answers}</h2></div>
        <div className="stat-card"><p className="muted">Salah</p><h2>{result.wrong_answers}</h2></div>
      </div>
      <div className="stat-card" style={{ marginTop: '1rem' }}>
        <p className="muted">Waktu penyelesaian</p>
        <h2>{result.completion_time}</h2>
        <p className="badge" style={{ marginTop: '1rem' }}>Grade: {grade}</p>
      </div>
    </div>
  );
}
