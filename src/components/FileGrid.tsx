'use client';

import React from 'react';
import {
  Row,
  Col,
  Card,
  Typography,
  Button,
  Upload,
  Tag,
  Space,
  Popconfirm,
  Empty,
  Breadcrumb,
  Tooltip,
  App as AntdApp,
} from 'antd';
import {
  FilePdfOutlined,
  FilePptOutlined,
  EyeOutlined,
  DownloadOutlined,
  PlayCircleOutlined,
  DeleteOutlined,
  UploadOutlined,
  ArrowLeftOutlined,
} from '@ant-design/icons';
import { FolderItem, FileItem } from '@/types';
import { useApp } from '@/context/AppContext';

const { Title, Text } = Typography;

interface FileGridProps {
  folder: FolderItem;
  files: FileItem[];
  onBack: () => void;
  onPreview: (file: FileItem) => void;
  onPresent: (file: FileItem) => void;
}

export function FileGrid({
  folder,
  files,
  onBack,
  onPreview,
  onPresent,
}: FileGridProps) {
  const { addFile, deleteFile } = useApp();
  const { message } = AntdApp.useApp();

  const handleUpload = (file: File) => {
    const ext = file.name.split('.').pop()?.toLowerCase();
    const isPdf = ext === 'pdf';
    const isPpt = ext === 'ppt' || ext === 'pptx';

    if (!isPdf && !isPpt) {
      message.error('Only PDF, PPT, and PPTX files are supported.');
      return Upload.LIST_IGNORE;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const sizeKb = file.size / 1024;
      const sizeLabel =
        sizeKb > 1024
          ? `${(sizeKb / 1024).toFixed(1)} MB`
          : `${Math.max(1, Math.round(sizeKb))} KB`;

      addFile({
        folderId: folder.id,
        name: file.name,
        type: isPdf ? 'pdf' : 'ppt',
        size: sizeLabel,
        dataUrl: typeof reader.result === 'string' ? reader.result : undefined,
        notes: '',
        slides: isPpt
          ? [
              {
                id: `slide-${Date.now()}-1`,
                title: file.name.replace(/\.(pptx?|PPTX?)$/, ''),
                bullets: [
                  'Uploaded presentation file ready for presenting',
                  'Use the timer and speaker notes panel on the right',
                ],
              },
            ]
          : undefined,
      });
      message.success(`${file.name} added to ${folder.name}`);
    };
    reader.readAsDataURL(file);
    return false;
  };

  const handleDownload = (file: FileItem) => {
    if (file.dataUrl) {
      const a = document.createElement('a');
      a.href = file.dataUrl;
      a.download = file.name;
      a.click();
      message.success(`Downloading ${file.name}`);
      return;
    }

    // Fallback for seeded PPTs without binary dataUrl: export slide deck summary
    const content = (file.slides || [])
      .map(
        (s, idx) =>
          `Slide ${idx + 1}: ${s.title}\n${s.bullets.map((b) => `  - ${b}`).join('\n')}`
      )
      .join('\n\n');
    const blob = new Blob([content || file.name], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${file.name}.txt`;
    a.click();
    URL.revokeObjectURL(url);
    message.success(`Downloaded outline for ${file.name}`);
  };

  return (
    <div>
      <Breadcrumb
        style={{ marginBottom: 12 }}
        items={[
          {
            title: (
              <a onClick={onBack} style={{ cursor: 'pointer' }}>
                All Folders
              </a>
            ),
          },
          { title: folder.name },
        ]}
      />

      <div
        style={{
          background: folder.color,
          borderRadius: 12,
          padding: '20px 24px',
          color: '#fff',
          marginBottom: 20,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 12,
        }}
      >
        <div>
          <Space align="center" style={{ marginBottom: 4 }}>
            <Button
              type="text"
              icon={<ArrowLeftOutlined />}
              onClick={onBack}
              style={{ color: '#fff', paddingLeft: 0 }}
            >
              Back
            </Button>
          </Space>
          <Title level={3} style={{ color: '#fff', margin: 0 }}>
            {folder.name}
          </Title>
          <Text style={{ color: 'rgba(255,255,255,0.88)' }}>
            {folder.subject} — {folder.description}
          </Text>
        </div>

        <Upload
          accept=".pdf,.ppt,.pptx"
          showUploadList={false}
          beforeUpload={handleUpload}
        >
          <Button size="large" icon={<UploadOutlined />}>
            Upload PDF / PPT
          </Button>
        </Upload>
      </div>

      {files.length === 0 ? (
        <Empty description="No files in this folder yet. Upload a PDF or PPT to begin." />
      ) : (
        <Row gutter={[16, 16]}>
          {files.map((file) => {
            const isPdf = file.type === 'pdf';
            return (
              <Col xs={24} sm={12} md={8} lg={6} key={file.id}>
                <Card
                  hoverable
                  style={{ height: '100%', display: 'flex', flexDirection: 'column' }}
                  actions={[
                    <Tooltip title="Preview" key="preview">
                      <Button
                        type="text"
                        icon={<EyeOutlined />}
                        onClick={() => onPreview(file)}
                      />
                    </Tooltip>,
                    <Tooltip title="Presentation Mode" key="present">
                      <Button
                        type="text"
                        icon={<PlayCircleOutlined />}
                        onClick={() => onPresent(file)}
                      />
                    </Tooltip>,
                    <Tooltip title="Download" key="download">
                      <Button
                        type="text"
                        icon={<DownloadOutlined />}
                        onClick={() => handleDownload(file)}
                      />
                    </Tooltip>,
                    <Popconfirm
                      key="delete"
                      title="Delete this file?"
                      onConfirm={() => deleteFile(file.id)}
                      okText="Delete"
                      okButtonProps={{ danger: true }}
                    >
                      <Button type="text" danger icon={<DeleteOutlined />} />
                    </Popconfirm>,
                  ]}
                >
                  <Space align="start" size={12}>
                    <div
                      style={{
                        fontSize: 32,
                        color: isPdf ? '#d93025' : '#e37400',
                        lineHeight: 1,
                      }}
                    >
                      {isPdf ? <FilePdfOutlined /> : <FilePptOutlined />}
                    </div>
                    <div style={{ minWidth: 0, flex: 1 }}>
                      <Text strong ellipsis style={{ display: 'block' }} title={file.name}>
                        {file.name}
                      </Text>
                      <Space size={6} style={{ marginTop: 6 }}>
                        <Tag color={isPdf ? 'red' : 'orange'}>
                          {file.type.toUpperCase()}
                        </Tag>
                        <Text type="secondary" style={{ fontSize: 12 }}>
                          {file.size}
                        </Text>
                      </Space>
                    </div>
                  </Space>
                </Card>
              </Col>
            );
          })}
        </Row>
      )}
    </div>
  );
}
