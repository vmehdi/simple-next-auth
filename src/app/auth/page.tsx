'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { authFormSchema, AuthFormSchema } from '@/lib/validation';
import { fetchRandomUser } from '@/lib/auth';
import { useAuth } from '@/contexts/AuthContext';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';
import styles from './page.module.scss';

export default function AuthPage() {
  const router = useRouter();
  const { login } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<AuthFormSchema>({
    resolver: zodResolver(authFormSchema),
  });

  const onSubmit = async (data: AuthFormSchema) => {
    setIsLoading(true);
    setError(null);

    try {
      const user = await fetchRandomUser();
      await login(user);
      router.push('/dashboard');
    } catch (err) {
      setError('Failed to login. Please try again.');
      console.error('Login error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <div className={styles.header}>
          <h1 className={styles.title}>Welcome Back</h1>
          <p className={styles.subtitle}>
            Please enter your phone number to continue
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
          <Input
            label="Phone Number"
            placeholder="09XXXXXXXXX"
            error={errors.phoneNumber?.message}
            maxLength={11}
            helperText="Enter your phone number"
            {...register('phoneNumber')}
          />

          {error && <div className={styles.error}>{error}</div>}

          <Button
            type="submit"
            loading={isLoading}
            className={styles.submitButton}
          >
            {isLoading ? 'Logging in...' : 'Login'}
          </Button>
        </form>
      </div>
    </div>
  );
}
