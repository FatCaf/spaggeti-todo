import {type TodoItem, TodoSchema } from '../types/todo';
import { z } from 'zod';

const STORAGE_KEY = 'todo_app_data';
const BACKUP_KEY = 'todo_app_data_backup';
const TEMP_KEY = 'todo_app_data_temp';

interface StorageEnvelope {
  data: TodoItem[];
  checksum: string;
}

const generateChecksum = (data: any): string => {
  return btoa(JSON.stringify(data)).slice(0, 10);
};

export const storage = {
  save(todos: TodoItem[]): void {
    const envelope: StorageEnvelope = {
      data: todos,
      checksum: generateChecksum(todos),
    };

    const raw = JSON.stringify(envelope);
    
    // Atomic Save implementation
    try {
      localStorage.setItem(TEMP_KEY, raw);
      const current = localStorage.getItem(STORAGE_KEY);
      if (current) {
        localStorage.setItem(BACKUP_KEY, current);
      }
      localStorage.setItem(STORAGE_KEY, raw);
      localStorage.removeItem(TEMP_KEY);
    } catch (e) {
      console.error('Failed to save data atomicly', e);
    }
  },

  load(): TodoItem[] {
    const loadFromKey = (key: string): TodoItem[] | null => {
      const raw = localStorage.getItem(key);
      if (!raw) return null;

      try {
        const envelope: StorageEnvelope = JSON.parse(raw);
        const currentChecksum = generateChecksum(envelope.data);

        if (currentChecksum !== envelope.checksum) {
          throw new Error('Checksum mismatch');
        }

        const validation = z.array(TodoSchema).safeParse(envelope.data);
        if (!validation.success) {
          throw new Error('Data validation failed');
        }

        return validation.data;
      } catch (e) {
        console.warn(`Failed to load from key ${key}`, e);
        return null;
      }
    };

    // Primary load
    let data = loadFromKey(STORAGE_KEY);

    // Recovery Mode
    if (data === null) {
      console.info('Attempting recovery from backup...');
      data = loadFromKey(BACKUP_KEY);
    }

    return data || [];
  }
};
