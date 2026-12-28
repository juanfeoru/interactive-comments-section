import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { initialComments } from '../data/initialData';
import type { Comment } from '../types/comment';
import { loadComments, saveComments } from './commentStorage';

const STORAGE_KEY = 'interactive-comments:comments';

function createMemoryStorage(): Storage {
  const store = new Map<string, string>();

  return {
    get length() {
      return store.size;
    },
    clear() {
      store.clear();
    },
    getItem(key) {
      return store.get(key) ?? null;
    },
    key(index) {
      return [...store.keys()][index] ?? null;
    },
    removeItem(key) {
      store.delete(key);
    },
    setItem(key, value) {
      store.set(key, String(value));
    },
  };
}

const sampleComment: Comment = {
  id: 'stored-1',
  content: 'Stored comment',
  createdAt: 1,
  score: 3,
  user: { username: 'amyrobson', avatar: '/avatar.webp' },
  replies: [],
};

describe('commentStorage', () => {
  let storage: Storage;

  beforeEach(() => {
    storage = createMemoryStorage();
    vi.stubGlobal('localStorage', storage);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('returns the initial comments when nothing is stored', () => {
    expect(loadComments()).toBe(initialComments);
  });

  it('returns the stored comments when the data is an array', () => {
    storage.setItem(STORAGE_KEY, JSON.stringify([sampleComment]));

    expect(loadComments()).toEqual([sampleComment]);
  });

  it('falls back to the initial comments when storage contains invalid JSON', () => {
    storage.setItem(STORAGE_KEY, '{broken');

    expect(loadComments()).toBe(initialComments);
  });

  it('falls back to the initial comments when the stored value is not an array', () => {
    storage.setItem(STORAGE_KEY, JSON.stringify({ hello: 'world' }));

    expect(loadComments()).toBe(initialComments);
  });

  it('falls back to the initial comments when storage cannot be read', () => {
    vi.spyOn(storage, 'getItem').mockImplementation(() => {
      throw new Error('SecurityError');
    });

    expect(loadComments()).toBe(initialComments);
  });

  it('saves comments as JSON under the storage key', () => {
    saveComments([sampleComment]);

    expect(storage.getItem(STORAGE_KEY)).toBe(JSON.stringify([sampleComment]));
  });

  it('does not throw when storage fails to write', () => {
    vi.spyOn(storage, 'setItem').mockImplementation(() => {
      throw new Error('QuotaExceededError');
    });

    expect(() => saveComments([sampleComment])).not.toThrow();
  });
});
