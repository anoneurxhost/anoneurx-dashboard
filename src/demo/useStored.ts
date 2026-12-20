import { useEffect, useState } from "react";

/** useState that survives a reload. Keys starting with "demo:" are cleared by "Reset demo". */
export const useStored = <T,>(key: string, initial: T) => {
  const [value, setValue] = useState<T>(() => {
    try {
      const saved = localStorage.getItem(key);
      return saved ? (JSON.parse(saved) as T) : initial;
    } catch {
      return initial;
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      /* storage blocked: keep it in memory */
    }
  }, [key, value]);
  return [value, setValue] as const;
};
