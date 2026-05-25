'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function RegisterPage() {
  const router = useRouter();
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    const payload = {
      nama: String((event.currentTarget.elements.namedItem('nama') as HTMLInputElement)?.value || ''),
      username: String((event.currentTarget.elements.namedItem('username') as HTMLInputElement)?.value || ''),
      email: String((event.currentTarget.elements.namedItem('email') as HTMLInputElement)?.value || ''),
      password: String((event.currentTarget.elements.namedItem('password') as HTMLInputElement)?.value || ''),
      password_confirm: String((event.currentTarget.elements.namedItem('password_confirm') as HTMLInputElement)?.value || ''),
    };

    const response = await fetch('/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    const data = await response.json();
    setLoading(false);

    if (!response.ok) {
      setError(data.error || 'Gagal membuat akun.');
      return;
    }

    setSuccess(data.message || 'Pendaftaran berhasil.');
    setTimeout(() => router.push('/login'), 1200);
  }

  return (
    <div className="hero" style={{ marginTop: '2rem' }}>
      <div className="grid cols-2">
        <div>
          <p className="badge">Daftar akun baru</p>
          <h1 style={{ marginBottom: '0.5rem' }}>Buat akun dan mulai menguji pengetahuanmu.</h1>
          <p className="muted">Semua data akun akan tersimpan ke tabel <strong>users</strong> MySQL yang sama dengan aplikasi lama.</p>
        </div>
        <div className="card" style={{ padding: '1.4rem' }}>
          {error ? <div className="alert error">{error}</div> : null}
          {success ? <div className="alert success">{success}</div> : null}
          <form onSubmit={handleSubmit}>
            <label>
              Nama Lengkap
              <input className="input" name="nama" required />
            </label>
            <label style={{ display: 'block', marginTop: '1rem' }}>
              Username
              <input className="input" name="username" required />
            </label>
            <label style={{ display: 'block', marginTop: '1rem' }}>
              Email
              <input className="input" type="email" name="email" required />
            </label>
            <label style={{ display: 'block', marginTop: '1rem' }}>
              Password
              <input className="input" type="password" name="password" minLength={6} required />
            </label>
            <label style={{ display: 'block', marginTop: '1rem' }}>
              Konfirmasi Password
              <input className="input" type="password" name="password_confirm" minLength={6} required />
            </label>
            <button className="btn btn-primary" style={{ marginTop: '1rem', width: '100%' }} disabled={loading}>
              {loading ? 'Memproses...' : 'Daftar Sekarang'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
