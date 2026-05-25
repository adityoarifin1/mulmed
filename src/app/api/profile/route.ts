import { NextRequest, NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import pool from '@/lib/db';
import { getSession } from '@/lib/session';

export async function GET() {
  const session = await getSession();

  if (!session.user) {
    return NextResponse.json({ error: 'User tidak terautentikasi.' }, { status: 401 });
  }

  const [rows] = await pool.execute('SELECT id, nama, username, email, bio, foto FROM users WHERE id = $1', [session.user.id]);
  const user = Array.isArray(rows) ? rows[0] as any : null;

  return NextResponse.json(user || {});
}

export async function POST(request: NextRequest) {
  const session = await getSession();

  if (!session.user) {
    return NextResponse.json({ error: 'User tidak terautentikasi.' }, { status: 401 });
  }

  const formData = await request.formData();
  const nama = String(formData.get('nama') || '');
  const email = String(formData.get('email') || '');
  const username = String(formData.get('username') || '');
  const bio = String(formData.get('bio') || '');
  const currentPassword = String(formData.get('current_password') || '');
  const newPassword = String(formData.get('new_password') || '');
  const confirmPassword = String(formData.get('confirm_password') || '');
  const avatar = formData.get('avatar') as File | null;

  const [rows] = await pool.execute('SELECT password, foto FROM users WHERE id = $1', [session.user.id]);
  const user = Array.isArray(rows) ? rows[0] as any : null;

  if (!user) {
    return NextResponse.json({ error: 'User tidak ditemukan.' }, { status: 404 });
  }

  if (currentPassword || newPassword || confirmPassword) {
    if (!currentPassword || !newPassword || !confirmPassword) {
      return NextResponse.json({ error: 'Semua password wajib diisi.' }, { status: 400 });
    }

    const valid = await bcrypt.compare(currentPassword, user.password);
    if (!valid) {
      return NextResponse.json({ error: 'Password lama tidak sesuai.' }, { status: 401 });
    }

    if (newPassword !== confirmPassword) {
      return NextResponse.json({ error: 'Password baru tidak cocok.' }, { status: 400 });
    }

    if (newPassword.length < 6) {
      return NextResponse.json({ error: 'Password baru minimal 6 karakter.' }, { status: 400 });
    }
  }

  let foto = String(user.foto || session.user.foto || '');
  if (avatar && avatar.size > 0) {
    const bytes = Buffer.from(await avatar.arrayBuffer());
    foto = `data:${avatar.type};base64,${bytes.toString('base64')}`;
  }

  if (currentPassword && newPassword && confirmPassword) {
    const hashed = await bcrypt.hash(newPassword, 10);
    await pool.execute(
      'UPDATE users SET nama = $1, username = $2, email = $3, bio = $4, foto = $5, password = $6 WHERE id = $7',
      [nama, username, email, bio, foto, hashed, session.user.id]
    );
  } else {
    await pool.execute(
      'UPDATE users SET nama = $1, username = $2, email = $3, bio = $4, foto = $5 WHERE id = $6',
      [nama, username, email, bio, foto, session.user.id]
    );
  }

  session.user = {
    ...session.user,
    nama,
    username,
    email,
    bio,
    foto,
  };
  await session.save();

  return NextResponse.json({ success: true });
}
