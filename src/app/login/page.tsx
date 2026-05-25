'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const router = useRouter();
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError('');

    const formData = new FormData(event.currentTarget);
    const payload = {
      identity: String(formData.get('identity') || ''),
      password: String(formData.get('password') || ''),
      remember: formData.get('remember') === 'on',
    };

    const response = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    const data = await response.json();
    setLoading(false);

    if (!response.ok) {
      setError(data.error || 'Gagal masuk.');
      return;
    }

    router.push(data.redirectTo || '/dashboard');
  }

  return (
    <div className="hero" style={{ marginTop: '2rem' }}>
      <div className="grid cols-2">
        <div>
          <p className="badge">Masuk ke Kuis Pengetahuan Umum</p>
          <h1 style={{ marginBottom: '0.5rem' }}>Akses quiz modern dan leaderboard kompetitif.</h1>
          <p className="muted">Aplikasi Next.js ini menyimpan sesi autentikasi dan hasil kuis di database MySQL yang sama.</p>
        </div>
        <div className="card" style={{ padding: '1.4rem' }}>
          {error ? <div className="alert error">{error}</div> : null}
          <form onSubmit={handleSubmit}>
            <label>
              Username atau Email
              <input className="input" name="identity" placeholder="Masukkan username atau email" required />
            </label>
            <label style={{ display: 'block', marginTop: '1rem' }}>
              Password
              <input className="input" type="password" name="password" placeholder="Masukkan password" required />
            </label>
            <label style={{ display: 'flex', gap: '0.75rem', marginTop: '1rem', alignItems: 'center' }}>
              <input type="checkbox" name="remember" />
              <span>Ingat saya</span>
            </label>
            <button className="btn btn-primary" style={{ marginTop: '1rem', width: '100%' }} disabled={loading}>
              {loading ? 'Memproses...' : 'Masuk'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
