import { redirect } from 'next/navigation';
import pool from '@/lib/db';
import { getSession } from '@/lib/session';

export default async function DashboardPage() {
  const session = await getSession();

  if (!session.user) {
    redirect('/login');
  }

  const [statsRows] = await pool.execute(
    'SELECT COUNT(*) AS total_games, COALESCE(MAX(score), 0) AS best_score FROM scores WHERE user_id = $1',
    [session.user.id]
  );
  const stats = Array.isArray(statsRows) ? (statsRows[0] as any) : { total_games: 0, best_score: 0 };

  return (
    <div style={{ marginTop: '1.5rem' }}>
      <section className="hero">
        <p className="badge">Dashboard</p>
        <h1 style={{ marginBottom: '0.5rem' }}>Halo, {session.user.nama}! Siap meningkatkan skor?</h1>
        <p className="muted">Akses kuis, leaderboard, profil, dan statistik permainan dari satu antarmuka Next.js.</p>
      </section>

      <div className="grid cols-3" style={{ marginTop: '1.2rem' }}>
        <div className="stat-card">
          <p className="muted">Total permain</p>
          <h2>{Number(stats.total_games || 0)}</h2>
        </div>
        <div className="stat-card">
          <p className="muted">Best score</p>
          <h2>{Number(stats.best_score || 0)}</h2>
        </div>
        <div className="stat-card">
          <p className="muted">Role</p>
          <h2>{session.user.role}</h2>
        </div>
      </div>

      <div className="grid cols-3" style={{ marginTop: '1.2rem' }}>
        <a href="/quiz" className="menu-card">
          <strong>Mulai Kuis</strong>
          <p className="muted">Kerjakan 10 soal acak dalam 7 menit.</p>
        </a>
        <a href="/leaderboard" className="menu-card">
          <strong>Leaderboard</strong>
          <p className="muted">Lihat top pemain dan skor terbaru.</p>
        </a>
        <a href="/profile" className="menu-card">
          <strong>Profil</strong>
          <p className="muted">Kelola profil, avatar, bio, dan password.</p>
        </a>
      </div>
    </div>
  );
}
