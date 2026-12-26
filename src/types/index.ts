export type FileType = 'pdf' | 'ppt';

export interface PresentationSlide {
  id: string;
  title: string;
  bullets: string[];
  speakerNotes?: string;
}

export interface FileItem {
  id: string;
  folderId: string;
  name: string;
  type: FileType;
  size: string;
  updatedAt: string;
  dataUrl?: string;
  slides?: PresentationSlide[];
  notes: string;
}

export interface FolderItem {
  id: string;
  name: string;
  subject: string;
  description: string;
  color: string;
  createdAt: string;
}

export interface TodoItem {
  id: string;
  title: string;
  completed: boolean;
  createdAt: string;
  reminderAt?: string;
  reminderTriggered?: boolean;
}

export type ThemeMode = 'light' | 'dark';
