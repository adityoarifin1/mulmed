import { NextRequest, NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import pool from '@/lib/db';

export async function POST(request: NextRequest) {
  const { nama, username, email, password, password_confirm } = await request.json();

  if (!nama || !username || !email || !password || !password_confirm) {
    return NextResponse.json({ error: 'Semua field wajib diisi.' }, { status: 400 });
  }

  if (password.length < 6) {
    return NextResponse.json({ error: 'Password minimal 6 karakter.' }, { status: 400 });
  }

  if (password !== password_confirm) {
    return NextResponse.json({ error: 'Password dan konfirmasi password tidak cocok.' }, { status: 400 });
  }

  const [existingRows] = await pool.execute('SELECT COUNT(*) AS total FROM users WHERE username = $1 OR email = $2', [username, email]);
  const total = Array.isArray(existingRows) ? Number((existingRows[0] as any).total) : 0;

  if (total > 0) {
    return NextResponse.json({ error: 'Username atau email sudah terdaftar.' }, { status: 409 });
  }

  const hashed = await bcrypt.hash(password, 10);
  await pool.execute('INSERT INTO users (nama, username, email, password) VALUES ($1, $2, $3, $4)', [nama, username, email, hashed]);

  return NextResponse.json({ success: true, message: 'Pendaftaran berhasil. Silakan login.' }, { status: 201 });
}
