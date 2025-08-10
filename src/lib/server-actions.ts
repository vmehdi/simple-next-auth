'use server';

import { cookies } from 'next/headers';
import { User } from '@/types/auth';

const USER_COOKIE_KEY = 'auth_user';

export async function setUserCookie(user: User) {
  const cookieStore = await cookies();
  cookieStore.set(USER_COOKIE_KEY, JSON.stringify(user), {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    maxAge: 7 * 24 * 60 * 60, // 7 days
  });
}

export async function removeUserCookie() {
  const cookieStore = await cookies();
  cookieStore.delete(USER_COOKIE_KEY);
}
