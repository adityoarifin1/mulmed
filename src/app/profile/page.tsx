import { redirect } from 'next/navigation';
import pool from '@/lib/db';
import { getSession } from '@/lib/session';
import { ProfileClient } from '@/components/profile-client';

export default async function ProfilePage() {
  const session = await getSession();

  if (!session.user) {
    redirect('/login');
  }

  const [statsRows] = await pool.execute(
    'SELECT COUNT(*) AS total_games, COALESCE(MAX(score), 0) AS best_score, COALESCE(AVG(score), 0) AS average_score FROM scores WHERE user_id = $1',
    [session.user.id]
  );
  const stats = Array.isArray(statsRows) ? (statsRows[0] as any) : { total_games: 0, best_score: 0, average_score: 0 };

  return (
    <div style={{ marginTop: '1.5rem' }}>
      <div className="hero">
        <p className="badge">Profil pengguna</p>
        <h1 style={{ marginBottom: '0.5rem' }}>Kelola informasi akun Anda</h1>
        <p className="muted">Perbarui avatar, bio, dan data akun tanpa meninggalkan Next.js.</p>
      </div>
      <ProfileClient user={session.user} stats={stats} />
    </div>
  );
}
