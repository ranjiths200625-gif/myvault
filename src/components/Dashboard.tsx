'use client';

import React, { useState, useEffect } from 'react';
import {
  Layout,
  Typography,
  Space,
  Switch,
  Button,
  Input,
  Row,
  Col,
  Badge,
  Tooltip,
  App as AntdApp,
} from 'antd';
import {
  LogoutOutlined,
  MoonOutlined,
  SunOutlined,
  SearchOutlined,
  BellOutlined,
  FolderOutlined,
} from '@ant-design/icons';
import { useApp } from '@/context/AppContext';
import { FileItem } from '@/types';
import { FolderGrid } from './FolderGrid';
import { FileGrid } from './FileGrid';
import { TodoPanel } from './TodoPanel';
import { FilePreviewModal } from './FilePreviewModal';
import { PresentationModal } from './PresentationModal';

const { Header, Content } = Layout;
const { Title } = Typography;

export function Dashboard() {
  const {
    themeMode,
    toggleTheme,
    logout,
    folders,
    files,
    todos,
    markReminderTriggered,
  } = useApp();
  const { notification } = AntdApp.useApp();

  const [selectedFolderId, setSelectedFolderId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [previewFile, setPreviewFile] = useState<FileItem | null>(null);
  const [presentFile, setPresentFile] = useState<FileItem | null>(null);

  // Check for due reminders every 15 seconds
  useEffect(() => {
    const checkReminders = () => {
      const now = Date.now();
      todos.forEach((todo) => {
        if (
          !todo.completed &&
          todo.reminderAt &&
          !todo.reminderTriggered &&
          new Date(todo.reminderAt).getTime() <= now
        ) {
          notification.info({
            message: 'Task Reminder',
            description: todo.title,
            icon: <BellOutlined style={{ color: '#1967d2' }} />,
            placement: 'topRight',
            duration: 6,
          });
          markReminderTriggered(todo.id);
        }
      });
    };

    checkReminders();
    const interval = setInterval(checkReminders, 15000);
    return () => clearInterval(interval);
  }, [todos, notification, markReminderTriggered]);

  const activeFolder = folders.find((f) => f.id === selectedFolderId) || null;

  const filteredFolders = folders.filter(
    (f) =>
      f.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      f.subject.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const folderFiles = activeFolder
    ? files.filter(
        (f) =>
          f.folderId === activeFolder.id &&
          f.name.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : [];

  const pendingRemindersCount = todos.filter(
    (t) => !t.completed && t.reminderAt
  ).length;

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Header
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 20px',
          background: themeMode === 'dark' ? '#141414' : '#ffffff',
          borderBottom: '1px solid rgba(128,128,128,0.18)',
          position: 'sticky',
          top: 0,
          zIndex: 10,
          gap: 12,
        }}
      >
        <Space
          align="center"
          style={{ cursor: 'pointer' }}
          onClick={() => setSelectedFolderId(null)}
        >
          <FolderOutlined style={{ fontSize: 22, color: '#1967d2' }} />
          <Title level={4} style={{ margin: 0 }}>
            DeckVault
          </Title>
        </Space>

        <Input
          prefix={<SearchOutlined />}
          placeholder="Search folders or files..."
          allowClear
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          style={{ maxWidth: 320, flex: 1 }}
        />

        <Space size={14}>
          <Tooltip title={`${pendingRemindersCount} pending reminder(s)`}>
            <Badge count={pendingRemindersCount} size="small">
              <BellOutlined style={{ fontSize: 18 }} />
            </Badge>
          </Tooltip>

          <Space size={6}>
            {themeMode === 'dark' ? <MoonOutlined /> : <SunOutlined />}
            <Switch
              checked={themeMode === 'dark'}
              onChange={toggleTheme}
              size="small"
              aria-label="Toggle dark mode"
            />
          </Space>

          <Button icon={<LogoutOutlined />} onClick={logout}>
            Lock
          </Button>
        </Space>
      </Header>

      <Content style={{ padding: '24px 20px', maxWidth: 1440, width: '100%', margin: '0 auto' }}>
        <Row gutter={[20, 20]}>
          <Col xs={24} xl={17}>
            {activeFolder ? (
              <FileGrid
                folder={activeFolder}
                files={folderFiles}
                onBack={() => setSelectedFolderId(null)}
                onPreview={(file) => setPreviewFile(file)}
                onPresent={(file) => setPresentFile(file)}
              />
            ) : (
              <FolderGrid
                folders={filteredFolders}
                files={files}
                onSelectFolder={(id) => setSelectedFolderId(id)}
              />
            )}
          </Col>

          <Col xs={24} xl={7}>
            <TodoPanel />
          </Col>
        </Row>
      </Content>

      <FilePreviewModal
        file={previewFile}
        onClose={() => setPreviewFile(null)}
        onPresent={(file) => setPresentFile(file)}
      />

      <PresentationModal
        file={presentFile}
        onClose={() => setPresentFile(null)}
      />
    </Layout>
  );
}
