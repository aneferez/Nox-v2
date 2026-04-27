import type { Reminder } from "../hooks/useReminders";

export default function Reminders({ reminders }: { reminders: Reminder[] }) {
  return (
    <div className="space-y-3">

      {reminders.length === 0 && (
        <p className="text-gray-500">No reminders</p>
      )}

      {reminders.map((r) => (
        <div key={r.id} className="bg-zinc-800 p-3 rounded">
          <p>{r.title}</p>
          <p className="text-sm text-gray-400">
            {new Date(r.datetime).toLocaleString()}
          </p>
        </div>
      ))}

    </div>
  );
}