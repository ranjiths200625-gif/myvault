'use client';

import React from 'react';
import { Modal, Button, Typography, Space, Card, Empty } from 'antd';
import {
  DownloadOutlined,
  PlayCircleOutlined,
  FilePdfOutlined,
  FilePptOutlined,
} from '@ant-design/icons';
import { FileItem } from '@/types';

const { Title, Text } = Typography;

interface FilePreviewModalProps {
  file: FileItem | null;
  onClose: () => void;
  onPresent: (file: FileItem) => void;
}

export function FilePreviewModal({ file, onClose, onPresent }: FilePreviewModalProps) {
  if (!file) return null;

  const handleDownload = () => {
    if (file.dataUrl) {
      const a = document.createElement('a');
      a.href = file.dataUrl;
      a.download = file.name;
      a.click();
      return;
    }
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
  };

  return (
    <Modal
      open={!!file}
      onCancel={onClose}
      width={860}
      title={
        <Space>
          {file.type === 'pdf' ? (
            <FilePdfOutlined style={{ color: '#d93025' }} />
          ) : (
            <FilePptOutlined style={{ color: '#e37400' }} />
          )}
          <span>{file.name}</span>
        </Space>
      }
      footer={[
        <Button key="download" icon={<DownloadOutlined />} onClick={handleDownload}>
          Download
        </Button>,
        <Button
          key="present"
          type="primary"
          icon={<PlayCircleOutlined />}
          onClick={() => {
            onClose();
            onPresent(file);
          }}
        >
          Presentation Mode
        </Button>,
      ]}
    >
      {file.type === 'pdf' ? (
        file.dataUrl ? (
          <iframe
            src={file.dataUrl}
            title={file.name}
            style={{
              width: '100%',
              height: '65vh',
              border: '1px solid rgba(128,128,128,0.2)',
              borderRadius: 8,
            }}
          />
        ) : (
          <Empty description="No PDF preview available. Use Download instead." />
        )
      ) : file.slides && file.slides.length > 0 ? (
        <div style={{ maxHeight: '65vh', overflowY: 'auto', paddingRight: 4 }}>
          <Space orientation="vertical" size={12} style={{ width: '100%' }}>
            {file.slides.map((slide, idx) => (
              <Card key={slide.id} size="small" title={`Slide ${idx + 1}: ${slide.title}`}>
                <ul style={{ margin: 0, paddingLeft: 20 }}>
                  {slide.bullets.map((b, i) => (
                    <li key={i} style={{ marginBottom: 4 }}>
                      <Text>{b}</Text>
                    </li>
                  ))}
                </ul>
              </Card>
            ))}
          </Space>
        </div>
      ) : (
        <Empty description="Slide preview unavailable for this binary PPTX. Use Download or Presentation Mode." />
      )}
    </Modal>
  );
}
