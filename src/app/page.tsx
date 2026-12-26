'use client';

import React, { Suspense } from 'react';
import { Spin } from 'antd';
import { useApp } from '@/context/AppContext';
import { PinLogin } from '@/components/PinLogin';
import { Dashboard } from '@/components/Dashboard';

function HomeContent() {
  const { isAuthenticated, hydrated } = useApp();

  if (!hydrated) {
    return (
      <div
        style={{
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Spin size="large" />
      </div>
    );
  }

  return isAuthenticated ? <Dashboard /> : <PinLogin />;
}

export default function HomePage() {
  return (
    <Suspense fallback={null}>
      <HomeContent />
    </Suspense>
  );
}
