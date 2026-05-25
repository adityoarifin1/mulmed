import './globals.css';
import type { Metadata } from 'next';
import Link from 'next/link';
import { getSession } from '@/lib/session';

export const metadata: Metadata = {
  title: 'Quiz Pengetahuan Umum',
  description: 'Aplikasi kuis Next.js berbasis database MySQL',
};

async function Navbar() {
  const session = await getSession();
  const user = session.user;

  return (
    <nav className="site-nav">
      <div className="nav-shell">
        <Link href="/" className="brand">Quiz Umum</Link>
        <div className="nav-links">
          {user ? (
            <>
              {user.role === 'admin' ? (
                <>
                  <Link href="/admin/dashboard">Dashboard Admin</Link>
                  <Link href="/admin/users">Kelola User</Link>
                  <Link href="/admin/questions">Kelola Soal</Link>
                  <Link href="/admin/scores">Lihat Skor</Link>
                </>
              ) : (
                <>
                  <Link href="/dashboard">Dashboard</Link>
                  <Link href="/quiz">Mulai Kuis</Link>
                  <Link href="/leaderboard">Leaderboard</Link>
                  <Link href="/profile">Profil</Link>
                  <Link href="/about">Tentang</Link>
                </>
              )}
              <Link href="/logout" className="nav-cta">Logout</Link>
            </>
          ) : (
            <>
              <Link href="/login">Login</Link>
              <Link href="/register">Register</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body>
        <Navbar />
        <main>{children}</main>
      </body>
    </html>
  );
}
