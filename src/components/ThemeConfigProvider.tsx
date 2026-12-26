'use client';

import React from 'react';
import { ConfigProvider, theme, App as AntdApp } from 'antd';
import { useApp } from '@/context/AppContext';

export function ThemeConfigProvider({ children }: { children: React.ReactNode }) {
  const { themeMode } = useApp();

  return (
    <ConfigProvider
      theme={{
        algorithm: themeMode === 'dark' ? theme.darkAlgorithm : theme.defaultAlgorithm,
        token: {
          colorPrimary: '#1967d2',
          borderRadius: 10,
        },
      }}
    >
      <AntdApp>{children}</AntdApp>
    </ConfigProvider>
  );
}
