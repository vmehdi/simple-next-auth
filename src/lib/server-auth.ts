import { cookies } from 'next/headers';
import { User } from '@/types/auth';

const USER_COOKIE_KEY = 'auth_user';

export const getServerUser = async (): Promise<User | null> => {
  try {
    const cookieStore = await cookies();
    const userData = cookieStore.get(USER_COOKIE_KEY);

    if (userData?.value) {
      return JSON.parse(userData.value) as User;
    }
  } catch (error) {
    console.error('Error parsing user data from server cookie:', error);
  }

  return null;
};

export const isAuthenticated = async (): Promise<boolean> => {
  return (await getServerUser()) !== null;
};
