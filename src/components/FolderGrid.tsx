'use client';

import React, { useState } from 'react';
import {
  Row,
  Col,
  Card,
  Typography,
  Button,
  Modal,
  Form,
  Input,
  Tag,
  Space,
  Popconfirm,
  Empty,
} from 'antd';
import {
  FolderOpenOutlined,
  PlusOutlined,
  DeleteOutlined,
  FileTextOutlined,
} from '@ant-design/icons';
import { FolderItem, FileItem } from '@/types';
import { useApp } from '@/context/AppContext';

const { Title, Text, Paragraph } = Typography;

const COLOR_PRESETS = [
  '#1967d2',
  '#1e8e3e',
  '#e37400',
  '#9334e6',
  '#d93025',
  '#007b83',
];

interface FolderGridProps {
  folders: FolderItem[];
  files: FileItem[];
  onSelectFolder: (folderId: string) => void;
}

export function FolderGrid({ folders, files, onSelectFolder }: FolderGridProps) {
  const { addFolder, deleteFolder } = useApp();
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedColor, setSelectedColor] = useState(COLOR_PRESETS[0]);
  const [form] = Form.useForm();

  const handleCreate = async () => {
    try {
      const values = await form.validateFields();
      addFolder({
        name: values.name,
        subject: values.subject || 'General',
        description: values.description || 'Personal files and presentations.',
        color: selectedColor,
      });
      form.resetFields();
      setModalOpen(false);
    } catch {
      // Validation handled by Form
    }
  };

  return (
    <div>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 12,
          marginBottom: 20,
        }}
      >
        <div>
          <Title level={4} style={{ margin: 0 }}>
            My Folders
          </Title>
          <Text type="secondary">
            Organize your PDFs and presentations in Classroom-style folders
          </Text>
        </div>
        <Button
          type="primary"
          icon={<PlusOutlined />}
          onClick={() => setModalOpen(true)}
        >
          New Folder
        </Button>
      </div>

      {folders.length === 0 ? (
        <Empty description="No folders yet. Create one to get started!" />
      ) : (
        <Row gutter={[16, 16]}>
          {folders.map((folder) => {
            const folderFiles = files.filter((f) => f.folderId === folder.id);
            const pdfCount = folderFiles.filter((f) => f.type === 'pdf').length;
            const pptCount = folderFiles.filter((f) => f.type === 'ppt').length;

            return (
              <Col xs={24} sm={12} md={8} lg={6} key={folder.id}>
                <Card
                  hoverable
                  styles={{ body: { padding: 16 } }}
                  style={{ overflow: 'hidden', height: '100%', display: 'flex', flexDirection: 'column' }}
                  cover={
                    <div
                      onClick={() => onSelectFolder(folder.id)}
                      style={{
                        background: folder.color,
                        padding: '20px 16px',
                        color: '#fff',
                        cursor: 'pointer',
                        position: 'relative',
                        minHeight: 104,
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'space-between',
                      }}
                    >
                      <div>
                        <Title
                          level={5}
                          ellipsis={{ rows: 1 }}
                          style={{ color: '#fff', margin: 0 }}
                        >
                          {folder.name}
                        </Title>
                        <Text style={{ color: 'rgba(255,255,255,0.85)', fontSize: 12 }}>
                          {folder.subject}
                        </Text>
                      </div>
                      <FolderOpenOutlined
                        style={{
                          position: 'absolute',
                          right: 14,
                          bottom: 12,
                          fontSize: 36,
                          opacity: 0.25,
                        }}
                      />
                    </div>
                  }
                  actions={[
                    <Button
                      key="open"
                      type="text"
                      icon={<FolderOpenOutlined />}
                      onClick={() => onSelectFolder(folder.id)}
                    >
                      Open
                    </Button>,
                    <Popconfirm
                      key="delete"
                      title="Delete folder?"
                      description="All files inside this folder will also be removed."
                      onConfirm={() => deleteFolder(folder.id)}
                      okText="Delete"
                      okButtonProps={{ danger: true }}
                    >
                      <Button type="text" danger icon={<DeleteOutlined />}>
                        Delete
                      </Button>
                    </Popconfirm>,
                  ]}
                >
                  <Paragraph
                    type="secondary"
                    ellipsis={{ rows: 2 }}
                    style={{ minHeight: 44, marginBottom: 12 }}
                  >
                    {folder.description}
                  </Paragraph>
                  <Space size={6} wrap>
                    <Tag icon={<FileTextOutlined />} color="blue">
                      {folderFiles.length} {folderFiles.length === 1 ? 'file' : 'files'}
                    </Tag>
                    {pdfCount > 0 && <Tag color="red">{pdfCount} PDF</Tag>}
                    {pptCount > 0 && <Tag color="orange">{pptCount} PPT</Tag>}
                  </Space>
                </Card>
              </Col>
            );
          })}
        </Row>
      )}

      <Modal
        title="Create New Folder"
        open={modalOpen}
        onOk={handleCreate}
        onCancel={() => setModalOpen(false)}
        okText="Create"
      >
        <Form form={form} layout="vertical" style={{ marginTop: 12 }}>
          <Form.Item
            name="name"
            label="Folder Name"
            rules={[{ required: true, message: 'Please enter a folder name' }]}
          >
            <Input placeholder="e.g., System Architecture" />
          </Form.Item>
          <Form.Item name="subject" label="Subject / Category">
            <Input placeholder="e.g., Engineering" />
          </Form.Item>
          <Form.Item name="description" label="Description">
            <Input.TextArea rows={2} placeholder="Brief description of contents..." />
          </Form.Item>
          <Form.Item label="Banner Color">
            <Space size={10}>
              {COLOR_PRESETS.map((color) => (
                <button
                  key={color}
                  type="button"
                  onClick={() => setSelectedColor(color)}
                  aria-label={`Select color ${color}`}
                  style={{
                    width: 28,
                    height: 28,
                    borderRadius: '50%',
                    background: color,
                    border: selectedColor === color ? '3px solid #000' : '2px solid transparent',
                    cursor: 'pointer',
                    outline: selectedColor === color ? '2px solid #fff' : 'none',
                  }}
                />
              ))}
            </Space>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
}
