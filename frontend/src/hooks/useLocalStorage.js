import { useState } from "react";
import { getStorageItem, setStorageItem } from "../utils/storage";

export default function useLocalStorage(key, initialValue) {
  const [storedValue, setStoredValue] = useState(() =>
    getStorageItem(key, initialValue)
  );

  const setValue = (value) => {
    const nextValue =
      typeof value === "function" ? value(storedValue) : value;
    setStoredValue(nextValue);
    setStorageItem(key, nextValue);
  };

  return [storedValue, setValue];
}
