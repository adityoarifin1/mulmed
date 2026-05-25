import { redirect } from 'next/navigation';
import { getSession } from '@/lib/session';

export default async function AboutPage() {
  const session = await getSession();

  if (!session.user) {
    redirect('/login');
  }

  return (
    <div className="card" style={{ marginTop: '1.5rem', padding: '1.4rem' }}>
      <h1>Tentang Kuis Pengetahuan Umum</h1>
      <p className="muted">Aplikasi ini dipindah ke Next.js dengan tetap memakai schema dan data MySQL yang sama.</p>
      <div className="grid cols-2" style={{ marginTop: '1rem' }}>
        <div>
          <h2>Fitur utama</h2>
          <ul>
            <li>Login dan registrasi akun</li>
            <li>Kuis 10 soal dengan timer</li>
            <li>Leaderboard dan statistik skor</li>
            <li>Profil pengguna dan upload avatar</li>
            <li>Admin panel untuk melihat ringkasan data</li>
          </ul>
        </div>
        <div>
          <h2>Struktur baru</h2>
          <ul>
            <li>App Router Next.js</li>
            <li>API routes untuk autentikasi dan kuis</li>
            <li>Session cookie menggunakan iron-session</li>
            <li>MySQL driver terhubung ke database existing</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
