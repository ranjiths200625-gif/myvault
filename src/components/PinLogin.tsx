'use client';

import React, { useState } from 'react';
import { Card, Input, Button, Typography, Space, Alert, Switch } from 'antd';
import { LockOutlined, UnlockOutlined, MoonOutlined, SunOutlined } from '@ant-design/icons';
import { useApp } from '@/context/AppContext';

const { Title, Text } = Typography;

export function PinLogin() {
  const { login, themeMode, toggleTheme } = useApp();
  const [pin, setPin] = useState('');
  const [error, setError] = useState(false);

  const handleSubmit = (value?: string) => {
    const code = value ?? pin;
    if (code.length !== 4) {
      setError(true);
      return;
    }
    const ok = login(code);
    if (!ok) {
      setError(true);
      setPin('');
    } else {
      setError(false);
    }
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 16,
        background:
          themeMode === 'dark'
            ? 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)'
            : 'linear-gradient(135deg, #e8f0fe 0%, #f8fafc 100%)',
      }}
    >
      <Card
        style={{
          width: '100%',
          maxWidth: 400,
          boxShadow: '0 12px 32px rgba(0, 0, 0, 0.12)',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 8 }}>
          <Space size={6}>
            {themeMode === 'dark' ? <MoonOutlined /> : <SunOutlined />}
            <Switch
              checked={themeMode === 'dark'}
              onChange={toggleTheme}
              size="small"
              aria-label="Toggle dark mode"
            />
          </Space>
        </div>

        <Space orientation="vertical" size="large" style={{ width: '100%', textAlign: 'center' }}>
          <div>
            <div
              style={{
                width: 56,
                height: 56,
                borderRadius: '50%',
                background: '#1967d2',
                color: '#fff',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 24,
                marginBottom: 12,
              }}
            >
              <LockOutlined />
            </div>
            <Title level={3} style={{ margin: 0 }}>
              DeckVault
            </Title>
            <Text type="secondary">Enter your 4-digit PIN to access your workspace</Text>
          </div>

          {error && (
            <Alert
              type="error"
              showIcon
              message="Incorrect PIN. Please try again (Default: 1234)."
            />
          )}

          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <Input.OTP
              length={4}
              mask="•"
              size="large"
              value={pin}
              onChange={(val) => {
                setPin(val);
                setError(false);
                if (val.length === 4) {
                  handleSubmit(val);
                }
              }}
              inputMode="numeric"
            />
          </div>

          <Button
            type="primary"
            size="large"
            block
            icon={<UnlockOutlined />}
            onClick={() => handleSubmit()}
            disabled={pin.length !== 4}
          >
            Unlock Dashboard
          </Button>

          <Text type="secondary" style={{ fontSize: 12 }}>
            Demo PIN: <Text code>1234</Text>
          </Text>
        </Space>
      </Card>
    </div>
  );
}
