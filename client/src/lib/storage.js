export const TASKS_KEY = 'taskboard.v1.tasks';
export const SETTINGS_KEY = 'taskboard.v1.settings';

/** Returns { value, exists, error }. Corrupt JSON → fallback with error: true. */
export function load(key, fallback) {
  let raw;
  try {
    raw = localStorage.getItem(key);
  } catch {
    return { value: fallback, exists: false, error: true };
  }
  if (raw == null) return { value: fallback, exists: false, error: false };
  try {
    return { value: JSON.parse(raw), exists: true, error: false };
  } catch {
    return { value: fallback, exists: true, error: true };
  }
}

export function save(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // storage full or blocked: ignore, the app keeps working in memory
  }
}
