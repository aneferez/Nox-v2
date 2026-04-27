import { useState } from "react";

export type Reminder = {
  id: number;
  title: string;
  datetime: string;
};

export default function useReminders() {
  const [reminders, setReminders] = useState<Reminder[]>([]);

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