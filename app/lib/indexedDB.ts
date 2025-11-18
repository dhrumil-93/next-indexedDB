'use client';

import { openDB } from 'idb';

export const initDB = async () => {
  return await openDB('notes-db', 1, {
    upgrade(db) {
      if (!db.objectStoreNames.contains('notes')) {
        db.createObjectStore('notes', { keyPath: 'id', autoIncrement: true });
      }
    },
  });
};

export const addNote = async (note: string) => {
  const db = await initDB();
  return await db.add('notes', { text: note, createdAt: new Date() });
};

export const getNotes = async () => {
  const db = await initDB();
  return await db.getAll('notes');
};

export const updateNote = async (id: number, text: string) => {
  const db = await initDB();
  return await db.put('notes', { id, text, updatedAt: new Date() });
};

export const deleteNote = async (id: number) => {
  const db = await initDB();
  return await db.delete('notes', id);
};
