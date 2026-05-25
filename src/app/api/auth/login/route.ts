import { NextRequest, NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import pool from '@/lib/db';
import { getSession } from '@/lib/session';

export async function POST(request: NextRequest) {
  const { identity, password } = await request.json();

  if (!identity || !password) {
    return NextResponse.json({ error: 'Username/Email dan password wajib diisi.' }, { status: 400 });
  }

  const [rows] = await pool.execute('SELECT * FROM users WHERE username = $1 OR email = $1 LIMIT 1', [identity]);
  const user = Array.isArray(rows) ? rows[0] as any : null;

  if (!user || !(await bcrypt.compare(password, user.password))) {
    return NextResponse.json({ error: 'Username/email atau password salah.' }, { status: 401 });
  }

  const session = await getSession();
  session.user = {
    id: Number(user.id),
    nama: String(user.nama),
    username: String(user.username),
    email: String(user.email),
    role: user.role === 'admin' ? 'admin' : 'user',
    foto: user.foto || undefined,
    bio: user.bio || '',
  };
  session.quiz = undefined;
  await session.save();

  return NextResponse.json({ success: true, redirectTo: user.role === 'admin' ? '/admin/dashboard' : '/dashboard' });
}
