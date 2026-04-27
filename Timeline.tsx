import type { Reminder } from "../hooks/useReminders";

type Props = {
  reminders: Reminder[];
  updateReminder: (id: number, updates: Partial<Reminder>) => void;
};

export default function Timeline({ reminders }: Props) {
  const today = new Date().toDateString();

  const list = reminders
    .filter((r) => new Date(r.datetime).toDateString() === today)
    .sort(
      (a, b) =>
        new Date(a.datetime).getTime() -
        new Date(b.datetime).getTime()
    );

  return (
    <div className="space-y-4">
      {list.length === 0 && (
        <p className="text-gray-500">No reminders today</p>
      )}

      {list.map((r) => (
        <div key={r.id} className="bg-zinc-800 p-3 rounded-lg">
          <p>{r.title}</p>
          <p className="text-sm text-gray-400">
            {new Date(r.datetime).toLocaleTimeString()}
          </p>
        </div>
      ))}
    </div>
  );
}