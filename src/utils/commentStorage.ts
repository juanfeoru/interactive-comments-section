import { initialComments } from '../data/initialData';
import type { Comment } from '../types/comment';

const STORAGE_KEY = 'interactive-comments:comments';

export function loadComments(): Comment[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);

    if (!raw) return initialComments;

    const parsed: unknown = JSON.parse(raw);

    if (!Array.isArray(parsed)) return initialComments;

    return parsed as Comment[];
  } catch {
    return initialComments;
  }
}

export function saveComments(comments: Comment[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(comments));
  } catch {}
}
