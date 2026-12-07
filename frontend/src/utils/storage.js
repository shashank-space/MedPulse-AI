export function getStorageItem(key, fallback = null) {
  try {
    const raw = localStorage.getItem(key);
    if (raw === null || raw === undefined) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

export function setStorageItem(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (error) {
    console.error(`Failed to persist storage key "${key}":`, error);
    return false;
  }
}

export function removeStorageItem(key) {
  try {
    localStorage.removeItem(key);
  } catch (error) {
    console.error(`Failed to remove storage key "${key}":`, error);
  }
}

export function seedStorageIfEmpty(key, initialValue) {
  const existing = getStorageItem(key, null);
  if (existing !== null) return existing;
  setStorageItem(key, initialValue);
  return initialValue;
}
