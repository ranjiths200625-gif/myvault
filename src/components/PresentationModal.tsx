'use client';

import React, { useState, useEffect } from 'react';
import {
  Modal,
  Row,
  Col,
  Button,
  Typography,
  Space,
  Input,
  Card,
  Tag,
  App as AntdApp,
} from 'antd';
import {
  PlayCircleOutlined,
  PauseCircleOutlined,
  ReloadOutlined,
  LeftOutlined,
  RightOutlined,
  SaveOutlined,
  ClockCircleOutlined,
} from '@ant-design/icons';
import { FileItem } from '@/types';
import { useApp } from '@/context/AppContext';

const { Title, Text } = Typography;

interface PresentationModalProps {
  file: FileItem | null;
  onClose: () => void;
}

export function PresentationModal({ file, onClose }: PresentationModalProps) {
  const { updateFileNotes } = useApp();
  const { message } = AntdApp.useApp();

  const [seconds, setSeconds] = useState(0);
  const [running, setRunning] = useState(false);
  const [slideIndex, setSlideIndex] = useState(0);
  const [notes, setNotes] = useState('');

  useEffect(() => {
    if (file) {
      setNotes(file.notes || '');
      setSlideIndex(0);
      setSeconds(0);
      setRunning(false);
    }
  }, [file]);

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => {
      setSeconds((s) => s + 1);
    }, 1000);
    return () => clearInterval(id);
  }, [running]);

  if (!file) return null;

  const formatTime = (totalSec: number) => {
    const mins = Math.floor(totalSec / 60)
      .toString()
      .padStart(2, '0');
    const secs = (totalSec % 60).toString().padStart(2, '0');
    return `${mins}:${secs}`;
  };

  const slides = file.slides || [];
  const currentSlide = slides[slideIndex];

  const handleSaveNotes = () => {
    updateFileNotes(file.id, notes);
    message.success('Presentation notes saved');
  };

  return (
    <Modal
      open={!!file}
      onCancel={() => {
        setRunning(false);
        onClose();
      }}
      footer={null}
      width="95vw"
      style={{ top: 20, maxWidth: 1280 }}
      title={
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 12,
            paddingRight: 28,
          }}
        >
          <Space>
            <Tag color={file.type === 'pdf' ? 'red' : 'orange'}>
              {file.type.toUpperCase()}
            </Tag>
            <Text strong>{file.name}</Text>
          </Space>

          <Space wrap>
            <Tag
              icon={<ClockCircleOutlined />}
              color={running ? 'processing' : 'default'}
              style={{ fontSize: 15, padding: '4px 10px' }}
            >
              {formatTime(seconds)}
            </Tag>
            <Button
              type={running ? 'default' : 'primary'}
              icon={running ? <PauseCircleOutlined /> : <PlayCircleOutlined />}
              onClick={() => setRunning((r) => !r)}
            >
              {running ? 'Pause' : 'Start Timer'}
            </Button>
            <Button
              icon={<ReloadOutlined />}
              onClick={() => {
                setRunning(false);
                setSeconds(0);
              }}
            >
              Reset
            </Button>
          </Space>
        </div>
      }
    >
      <Row gutter={[16, 16]}>
        <Col xs={24} lg={16}>
          {file.type === 'pdf' && file.dataUrl ? (
            <iframe
              src={file.dataUrl}
              title={file.name}
              style={{
                width: '100%',
                height: '68vh',
                border: '1px solid rgba(128,128,128,0.2)',
                borderRadius: 10,
              }}
            />
          ) : (
            <Card
              style={{
                minHeight: '68vh',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                background: 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)',
                color: '#fff',
              }}
              styles={{
                body: {
                  flex: 1,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  padding: 32,
                },
              }}
            >
              <div>
                <Text style={{ color: 'rgba(255,255,255,0.65)' }}>
                  Slide {slides.length > 0 ? slideIndex + 1 : 1} of {Math.max(1, slides.length)}
                </Text>
                <Title level={2} style={{ color: '#fff', marginTop: 8 }}>
                  {currentSlide ? currentSlide.title : file.name}
                </Title>
                <ul style={{ fontSize: 18, lineHeight: 1.8, marginTop: 24 }}>
                  {(currentSlide?.bullets || ['Ready to present.']).map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
              </div>

              {slides.length > 1 && (
                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 24 }}>
                  <Button
                    icon={<LeftOutlined />}
                    disabled={slideIndex === 0}
                    onClick={() => setSlideIndex((i) => Math.max(0, i - 1))}
                  >
                    Previous
                  </Button>
                  <Button
                    type="primary"
                    icon={<RightOutlined />}
                    iconPosition="end"
                    disabled={slideIndex === slides.length - 1}
                    onClick={() => setSlideIndex((i) => Math.min(slides.length - 1, i + 1))}
                  >
                    Next
                  </Button>
                </div>
              )}
            </Card>
          )}
        </Col>

        <Col xs={24} lg={8}>
          <Card
            title="Presenter Notes"
            extra={
              <Button
                type="primary"
                size="small"
                icon={<SaveOutlined />}
                onClick={handleSaveNotes}
              >
                Save
              </Button>
            }
            style={{ height: '100%' }}
          >
            <Input.TextArea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              onBlur={() => updateFileNotes(file.id, notes)}
              placeholder="Write talking points, reminders, or Q&A notes here..."
              rows={16}
              style={{ resize: 'none' }}
            />
          </Card>
        </Col>
      </Row>
    </Modal>
  );
}
