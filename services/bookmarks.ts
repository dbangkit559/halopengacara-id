export type BookmarkType = 'artikel' | 'regulasi' | 'tanya';

export interface BookmarkItem {
  id: string;
  type: BookmarkType;
  title: string;
  subtitle?: string;
  url: string;
  savedAt: string;
}

const STORAGE_KEY = 'hp_bookmarks';

export function getBookmarks(): BookmarkItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function isBookmarked(id: string): boolean {
  return getBookmarks().some((b) => b.id === id);
}

export function toggleBookmark(item: Omit<BookmarkItem, 'savedAt'>): boolean {
  const current = getBookmarks();
  const exists = current.some((b) => b.id === item.id);
  const next = exists
    ? current.filter((b) => b.id !== item.id)
    : [{ ...item, savedAt: new Date().toISOString() }, ...current].slice(0, 100);
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    window.dispatchEvent(new Event('hp-bookmarks-changed'));
  } catch {
    // ignore storage errors
  }
  return !exists;
}
