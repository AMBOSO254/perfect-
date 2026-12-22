import { INITIAL_SUCCESS_STORIES } from '../data/businessOpportunity';
import { SuccessStory } from '../types/wellness';

const STORIES_STORAGE_KEY = 'phs_oqata_success_stories_v1';
const ADMIN_PIN_STORAGE_KEY = 'phs_oqata_story_admin_pin_v1';
const DEFAULT_ADMIN_PIN = 'OQATA2026';

const IDB_NAME = 'phs_oqata_story_media_db';
const IDB_VERSION = 1;
const IDB_STORE = 'media_blobs';

function openMediaDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('IndexedDB is unavailable in this browser.'));
      return;
    }
    const request = indexedDB.open(IDB_NAME, IDB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(IDB_STORE)) {
        db.createObjectStore(IDB_STORE);
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error ?? new Error('Failed to open media DB.'));
  });
}

export async function saveMediaFile(file: File): Promise<string> {
  const id = `media_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
  try {
    const db = await openMediaDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(IDB_STORE, 'readwrite');
      tx.objectStore(IDB_STORE).put(file, id);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error ?? new Error('Failed to save file.'));
    });
    return `idb://${id}`;
  } catch {
    // Fallback to Data URL if IndexedDB is blocked
    return new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result));
      reader.onerror = () => reject(new Error('Could not read uploaded file.'));
      reader.readAsDataURL(file);
    });
  }
}

export async function resolveMediaUrl(url: string): Promise<string> {
  if (!url) return '';
  if (!url.startsWith('idb://')) return url;
  const key = url.slice('idb://'.length);
  try {
    const db = await openMediaDb();
    const blob = await new Promise<Blob | undefined>((resolve, reject) => {
      const tx = db.transaction(IDB_STORE, 'readonly');
      const req = tx.objectStore(IDB_STORE).get(key);
      req.onsuccess = () => resolve(req.result as Blob | undefined);
      req.onerror = () => reject(req.error ?? new Error('Failed to load file.'));
    });
    if (!blob) return '';
    return URL.createObjectURL(blob);
  } catch {
    return '';
  }
}

export async function deleteMediaBlob(url: string): Promise<void> {
  if (!url.startsWith('idb://')) return;
  const key = url.slice('idb://'.length);
  try {
    const db = await openMediaDb();
    await new Promise<void>((resolve) => {
      const tx = db.transaction(IDB_STORE, 'readwrite');
      tx.objectStore(IDB_STORE).delete(key);
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    });
  } catch {
    // Best-effort cleanup
  }
}

export function loadStories(): SuccessStory[] {
  try {
    const raw = localStorage.getItem(STORIES_STORAGE_KEY);
    if (!raw) return INITIAL_SUCCESS_STORIES;
    const parsed = JSON.parse(raw) as SuccessStory[];
    if (!Array.isArray(parsed) || parsed.length === 0) {
      return INITIAL_SUCCESS_STORIES;
    }
    return [...parsed].sort((a, b) => a.order - b.order);
  } catch {
    return INITIAL_SUCCESS_STORIES;
  }
}

export function saveStories(stories: SuccessStory[]): void {
  try {
    const normalized = [...stories]
      .sort((a, b) => a.order - b.order)
      .map((s, idx) => ({ ...s, order: idx + 1 }));
    localStorage.setItem(STORIES_STORAGE_KEY, JSON.stringify(normalized));
  } catch {
    // Ignore storage quota errors
  }
}

export function resetStoriesToDefault(): SuccessStory[] {
  saveStories(INITIAL_SUCCESS_STORIES);
  return INITIAL_SUCCESS_STORIES;
}

export function getAdminPin(): string {
  try {
    return localStorage.getItem(ADMIN_PIN_STORAGE_KEY) || DEFAULT_ADMIN_PIN;
  } catch {
    return DEFAULT_ADMIN_PIN;
  }
}

export function setAdminPin(newPin: string): void {
  try {
    const cleaned = newPin.trim();
    if (cleaned.length >= 4) {
      localStorage.setItem(ADMIN_PIN_STORAGE_KEY, cleaned);
    }
  } catch {
    // Ignore
  }
}

export function createEmptyStory(order: number, slotNumber?: number): SuccessStory {
  return {
    id: slotNumber ? `story-slot-${slotNumber}` : `story-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    slotNumber,
    status: 'draft',
    featured: false,
    order,
    fullName: '',
    age: '',
    country: '',
    profession: '',
    yearJoined: new Date().getFullYear().toString(),
    storyTitle: '',
    profilePhoto: '',
    personalIntroduction: '',
    beforeJoining: '',
    businessJourney: '',
    challenges: '',
    achievements: '',
    leadershipExperience: '',
    recognition: '',
    lifestyleChanges: '',
    futureGoals: '',
    personalTestimony: '',
    disclaimer:
      'All results and milestones described represent this individual’s personal experience and are not typical or guaranteed outcomes.',
    highlights: [],
    media: [],
    beforeAfter: {
      enabled: false,
      beforeImage: '',
      afterImage: '',
      beforeLabel: 'Before Joining',
      afterLabel: 'Journey Milestone',
      beforeDescription: '',
      afterDescription: '',
      transformationStory: '',
      milestones: [],
    },
    updatedAt: new Date().toISOString(),
  };
}

export function formatBytes(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return '';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}
