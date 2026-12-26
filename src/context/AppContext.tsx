'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { FolderItem, FileItem, TodoItem, ThemeMode } from '@/types';
import { INITIAL_FOLDERS, INITIAL_FILES, INITIAL_TODOS } from '@/data/seedData';

interface AppContextValue {
  isAuthenticated: boolean;
  themeMode: ThemeMode;
  folders: FolderItem[];
  files: FileItem[];
  todos: TodoItem[];
  hydrated: boolean;
  login: (pin: string) => boolean;
  logout: () => void;
  toggleTheme: () => void;
  addFolder: (folder: Omit<FolderItem, 'id' | 'createdAt'>) => void;
  deleteFolder: (id: string) => void;
  addFile: (file: Omit<FileItem, 'id' | 'updatedAt'>) => void;
  deleteFile: (id: string) => void;
  updateFileNotes: (fileId: string, notes: string) => void;
  addTodo: (title: string, reminderAt?: string) => void;
  toggleTodo: (id: string) => void;
  deleteTodo: (id: string) => void;
  updateTodoReminder: (id: string, reminderAt?: string) => void;
  markReminderTriggered: (id: string) => void;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

const STORAGE_KEYS = {
  AUTH: 'pfp_auth_v1',
  THEME: 'pfp_theme_v1',
  FOLDERS: 'pfp_folders_v1',
  FILES: 'pfp_files_v1',
  TODOS: 'pfp_todos_v1',
};

const DEFAULT_PIN = '1234';

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [hydrated, setHydrated] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [themeMode, setThemeMode] = useState<ThemeMode>('light');
  const [folders, setFolders] = useState<FolderItem[]>(INITIAL_FOLDERS);
  const [files, setFiles] = useState<FileItem[]>(INITIAL_FILES);
  const [todos, setTodos] = useState<TodoItem[]>(INITIAL_TODOS);

  useEffect(() => {
    try {
      const savedAuth = localStorage.getItem(STORAGE_KEYS.AUTH);
      const savedTheme = localStorage.getItem(STORAGE_KEYS.THEME) as ThemeMode | null;
      const savedFolders = localStorage.getItem(STORAGE_KEYS.FOLDERS);
      const savedFiles = localStorage.getItem(STORAGE_KEYS.FILES);
      const savedTodos = localStorage.getItem(STORAGE_KEYS.TODOS);

      if (savedAuth === 'true') setIsAuthenticated(true);
      if (savedTheme === 'dark' || savedTheme === 'light') setThemeMode(savedTheme);
      if (savedFolders) setFolders(JSON.parse(savedFolders));
      if (savedFiles) setFiles(JSON.parse(savedFiles));
      if (savedTodos) setTodos(JSON.parse(savedTodos));
    } catch {
      // Fallback to defaults if localStorage is unavailable or corrupted
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEYS.AUTH, String(isAuthenticated));
      localStorage.setItem(STORAGE_KEYS.THEME, themeMode);
      localStorage.setItem(STORAGE_KEYS.FOLDERS, JSON.stringify(folders));
      localStorage.setItem(STORAGE_KEYS.FILES, JSON.stringify(files));
      localStorage.setItem(STORAGE_KEYS.TODOS, JSON.stringify(todos));
    } catch {
      // Ignore storage quota errors
    }
  }, [hydrated, isAuthenticated, themeMode, folders, files, todos]);

  const login = useCallback((pin: string) => {
    if (pin === DEFAULT_PIN) {
      setIsAuthenticated(true);
      return true;
    }
    return false;
  }, []);

  const logout = useCallback(() => {
    setIsAuthenticated(false);
  }, []);

  const toggleTheme = useCallback(() => {
    setThemeMode((prev) => (prev === 'light' ? 'dark' : 'light'));
  }, []);

  const addFolder = useCallback((folder: Omit<FolderItem, 'id' | 'createdAt'>) => {
    const newFolder: FolderItem = {
      ...folder,
      id: `folder-${Date.now()}`,
      createdAt: new Date().toISOString(),
    };
    setFolders((prev) => [newFolder, ...prev]);
  }, []);

  const deleteFolder = useCallback((id: string) => {
    setFolders((prev) => prev.filter((f) => f.id !== id));
    setFiles((prev) => prev.filter((file) => file.folderId !== id));
  }, []);

  const addFile = useCallback((file: Omit<FileItem, 'id' | 'updatedAt'>) => {
    const newFile: FileItem = {
      ...file,
      id: `file-${Date.now()}`,
      updatedAt: new Date().toISOString(),
    };
    setFiles((prev) => [newFile, ...prev]);
  }, []);

  const deleteFile = useCallback((id: string) => {
    setFiles((prev) => prev.filter((f) => f.id !== id));
  }, []);

  const updateFileNotes = useCallback((fileId: string, notes: string) => {
    setFiles((prev) =>
      prev.map((f) =>
        f.id === fileId ? { ...f, notes, updatedAt: new Date().toISOString() } : f
      )
    );
  }, []);

  const addTodo = useCallback((title: string, reminderAt?: string) => {
    const newTodo: TodoItem = {
      id: `todo-${Date.now()}`,
      title,
      completed: false,
      createdAt: new Date().toISOString(),
      reminderAt,
      reminderTriggered: false,
    };
    setTodos((prev) => [newTodo, ...prev]);
  }, []);

  const toggleTodo = useCallback((id: string) => {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  }, []);

  const deleteTodo = useCallback((id: string) => {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const updateTodoReminder = useCallback((id: string, reminderAt?: string) => {
    setTodos((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, reminderAt, reminderTriggered: false } : t
      )
    );
  }, []);

  const markReminderTriggered = useCallback((id: string) => {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, reminderTriggered: true } : t))
    );
  }, []);

  return (
    <AppContext.Provider
      value={{
        isAuthenticated,
        themeMode,
        folders,
        files,
        todos,
        hydrated,
        login,
        logout,
        toggleTheme,
        addFolder,
        deleteFolder,
        addFile,
        deleteFile,
        updateFileNotes,
        addTodo,
        toggleTodo,
        deleteTodo,
        updateTodoReminder,
        markReminderTriggered,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return ctx;
}
