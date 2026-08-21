import { useEffect, useState } from "react";

export type Reminder = {
  id: number;
  title: string;
  datetime: string;
};

export const REMINDERS_STORAGE_KEY = "nox.reminders";

const readStoredReminders = (): Reminder[] => {
  if (typeof window === "undefined") return [];

  try {
    const stored = window.localStorage.getItem(REMINDERS_STORAGE_KEY);
    if (!stored) return [];

    const parsed: unknown = JSON.parse(stored);
    return Array.isArray(parsed) ? (parsed as Reminder[]) : [];
  } catch {
    return [];
  }
};

export default function useReminders() {
  const [reminders, setReminders] = useState<Reminder[]>(readStoredReminders);

  useEffect(() => {
    window.localStorage.setItem(REMINDERS_STORAGE_KEY, JSON.stringify(reminders));
  }, [reminders]);

  const addReminder = (title: string, datetime: string) => {
    const newReminder: Reminder = {
      id: Date.now(),
      title,
      datetime: new Date(datetime).toISOString(),
    };

    setReminders((prev) => [...prev, newReminder]);
  };

  const updateReminder = (id: number, updates: Partial<Reminder>) => {
    setReminders((prev) =>
      prev.map((r) => (r.id === id ? { ...r, ...updates } : r))
    );
  };

  return { reminders, addReminder, updateReminder };
}
