import { User, RandomUserResponse } from '@/types/auth';
import Cookies from 'js-cookie';

const USER_COOKIE_KEY = 'auth_user';
const COOKIE_OPTIONS = {
  expires: 7, // 7 days
  secure: process.env.NODE_ENV === 'production',
  sameSite: 'strict' as const,
};

export const fetchRandomUser = async (): Promise<User> => {
  try {
    const response = await fetch('https://randomuser.me/api/?results=1&nat=us');

    if (!response.ok) {
      throw new Error('Failed to fetch user data');
    }

    const data: RandomUserResponse = await response.json();

    if (!data.results || data.results.length === 0) {
      throw new Error('No user data received');
    }

    return data.results[0];
  } catch (error) {
    console.error('Error fetching user:', error);
    throw error;
  }
};

export const storeUser = (user: User): void => {
  try {
    Cookies.set(USER_COOKIE_KEY, JSON.stringify(user), COOKIE_OPTIONS);
  } catch (error) {
    console.error('Error storing user in cookie:', error);
  }
};

export const getUser = (): User | null => {
  try {
    const userData = Cookies.get(USER_COOKIE_KEY);
    if (userData) {
      return JSON.parse(userData) as User;
    }
  } catch (error) {
    console.error('Error parsing user data from cookie:', error);
  }
  return null;
};

export const clearUser = (): void => {
  try {
    Cookies.remove(USER_COOKIE_KEY);
  } catch (error) {
    console.error('Error removing user cookie:', error);
  }
};
