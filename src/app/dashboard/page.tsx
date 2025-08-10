import React from 'react';
import { redirect } from 'next/navigation';
import { getServerUser } from '@/lib/server-auth';
import DashboardClient from './DashboardClient';

export default async function DashboardPage() {
  const user = await getServerUser();

  if (!user) {
    redirect('/auth');
  }

  return <DashboardClient user={user} />;
}
