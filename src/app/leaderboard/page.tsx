import { redirect } from 'next/navigation';
import pool from '@/lib/db';
import { getSession } from '@/lib/session';

export default async function LeaderboardPage() {
  const session = await getSession();

  if (!session.user) {
    redirect('/login');
  }

  const [rows] = await pool.execute(
    'SELECT s.score, s.created_at, u.nama, u.username FROM scores s JOIN users u ON s.user_id = u.id ORDER BY s.score DESC, s.created_at ASC LIMIT 50'
  );

  const leaders = Array.isArray(rows) ? rows : [];

  return (
    <div className="card" style={{ marginTop: '1.5rem', padding: '1.4rem' }}>
      <h1 style={{ marginBottom: '0.5rem' }}>Leaderboard</h1>
      <p className="muted">Ranking pemain berdasarkan skor tertinggi.</p>
      <div style={{ overflowX: 'auto', marginTop: '1rem' }}>
        <table className="table">
          <thead>
            <tr>
              <th>#</th>
              <th>Nama</th>
              <th>Username</th>
              <th>Skor</th>
              <th>Tanggal</th>
            </tr>
          </thead>
          <tbody>
            {leaders.map((row: any, index: number) => (
              <tr key={`${row.username}-${row.created_at}`}>
                <td>{index + 1}</td>
                <td>{row.nama}</td>
                <td>{row.username}</td>
                <td>{row.score}</td>
                <td>{new Date(row.created_at).toLocaleString('id-ID')}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
