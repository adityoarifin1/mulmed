import { redirect } from 'next/navigation';
import { getSession } from '@/lib/session';

export default async function LogoutPage() {
  const session = await getSession();
  session.destroy();
  redirect('/login');
}
