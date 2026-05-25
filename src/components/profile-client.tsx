'use client';

import { useState } from 'react';

export function ProfileClient({ user, stats }: { user: any; stats: any }) {
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [bio, setBio] = useState(user.bio || '');

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError('');
    setMessage('');

    const formData = new FormData(event.currentTarget);
    const response = await fetch('/api/profile', {
      method: 'POST',
      body: formData,
    });

    const data = await response.json();
    setLoading(false);

    if (!response.ok) {
      setError(data.error || 'Gagal memperbarui profil.');
      return;
    }

    setMessage('Profil berhasil diperbarui.');
  }

  const avatarSrc = user.foto?.startsWith('uploads/') ? `/${user.foto}` : `/${user.foto || 'assets/img/default-avatar.svg'}`;

  return (
    <div className="grid cols-2" style={{ marginTop: '1.2rem', alignItems: 'start' }}>
      <div className="card" style={{ padding: '1.4rem' }}>
        <img src={avatarSrc} className="avatar" alt="Avatar" />
        <h2 style={{ marginBottom: '0.3rem' }}>{user.nama}</h2>
        <p className="muted">@{user.username}</p>
        <p className="muted">{user.email}</p>
        <p style={{ marginTop: '1rem' }}>{user.bio || 'Belum ada deskripsi diri.'}</p>
        <div className="grid cols-3" style={{ marginTop: '1rem' }}>
          <div className="stat-card">
            <p className="muted">Total bermain</p>
            <h3>{stats.total_games}</h3>
          </div>
          <div className="stat-card">
            <p className="muted">Best score</p>
            <h3>{stats.best_score}</h3>
          </div>
          <div className="stat-card">
            <p className="muted">Rata-rata</p>
            <h3>{stats.average_score.toFixed(1)}</h3>
          </div>
        </div>
      </div>

      <div className="card" style={{ padding: '1.4rem' }}>
        {error ? <div className="alert error">{error}</div> : null}
        {message ? <div className="alert success">{message}</div> : null}
        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <label>
              Nama Lengkap
              <input className="input" name="nama" defaultValue={user.nama} required />
            </label>
            <label>
              Username
              <input className="input" name="username" defaultValue={user.username} required />
            </label>
            <label>
              Email
              <input className="input" name="email" type="email" defaultValue={user.email} required />
            </label>
            <label>
              Upload Foto Profil
              <input className="input" name="avatar" type="file" accept="image/*" />
            </label>
            <label>
              Password Lama
              <input className="input" name="current_password" type="password" placeholder="Masukkan password lama jika ingin mengubah" />
            </label>
            <label>
              Password Baru
              <input className="input" name="new_password" type="password" placeholder="Kosongkan jika tidak ingin mengubah" />
            </label>
            <label>
              Konfirmasi Password
              <input className="input" name="confirm_password" type="password" placeholder="Ulangi password baru" />
            </label>
          </div>

          <label style={{ display: 'block', marginTop: '1rem' }}>
            Deskripsi Diri
            <textarea
              name="bio"
              rows={5}
              className="input"
              maxLength={1000}
              value={bio}
              onChange={(event) => setBio(event.target.value)}
            />
          </label>

          <div className="muted" style={{ marginTop: '0.5rem' }}>{bio.length}/1000 karakter</div>

          <button className="btn btn-primary" style={{ marginTop: '1rem' }} disabled={loading}>
            {loading ? 'Menyimpan...' : 'Simpan Perubahan'}
          </button>
        </form>
      </div>
    </div>
  );
}
