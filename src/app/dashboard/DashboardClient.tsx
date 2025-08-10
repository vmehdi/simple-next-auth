'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { User } from '@/types/auth';
import Button from '@/components/ui/Button';
import styles from './page.module.scss';

interface DashboardClientProps {
  user: User;
}

export default function DashboardClient({ user }: DashboardClientProps) {
  const router = useRouter();
  const { logout } = useAuth();

  const handleLogout = async () => {
    await logout();
    router.push('/auth');
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div className={styles.welcome}>
          <h1 className={styles.title}>Welcome to the Dashboard</h1>
          <p className={styles.subtitle}>
            Hello, {user.name.first} {user.name.last}!
          </p>
        </div>
        <Button variant="outline" onClick={handleLogout}>
          Logout
        </Button>
      </div>

      <div className={styles.content}>
        <div className={styles.userCard}>
          <div className={styles.userInfo}>
            <img
              src={user.picture.large}
              alt={`${user.name.first} ${user.name.last}`}
              className={styles.avatar}
            />
            <div className={styles.userDetails}>
              <h2 className={styles.userName}>
                {user.name.title} {user.name.first} {user.name.last}
              </h2>
              <p className={styles.userEmail}>{user.email}</p>
              <p className={styles.userLocation}>
                {user.location.city}, {user.location.state}, {user.location.country}
              </p>
            </div>
          </div>
        </div>

        <div className={styles.stats}>
          <div className={styles.statCard}>
            <h3>Age</h3>
            <p>{user.dob.age} years old</p>
          </div>
          <div className={styles.statCard}>
            <h3>Phone</h3>
            <p>{user.phone}</p>
          </div>
          <div className={styles.statCard}>
            <h3>Cell</h3>
            <p>{user.cell}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
