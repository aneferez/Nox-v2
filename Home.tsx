import { useState } from "react";
import { CalendarDays } from "lucide-react";
import AnalogClock from "./AnalogClock";

import {
  requestNotificationPermission,
  scheduleNotification,
} from "./notifications";

type Props = {
  addReminder: (title: string, datetime: string) => void;
};

export default function Home({ addReminder }: Props) {
  const [title, setTitle] = useState("");
  const [datetime, setDatetime] = useState("");

  const handleAdd = async () => {
    if (!title || !datetime) return;

    const granted = await requestNotificationPermission();

    addReminder(title, datetime);

    if (granted) {
      scheduleNotification(title, datetime);
    }

    setTitle("");
    setDatetime("");
  };

  return (
    <div className="max-w-xl mx-auto space-y-8">

      {/* CLOCK */}
      <div className="flex flex-col items-center justify-center mt-4">
        <div className="bg-zinc-900/80 backdrop-blur-md p-6 rounded-3xl border border-zinc-800 shadow-xl">
          <AnalogClock />
        </div>

        <p className="text-gray-400 text-sm mt-4 tracking-wide">
          Current Time
        </p>
      </div>

      {/* ADD REMINDER */}
      <div className="bg-zinc-900 p-5 rounded-2xl border border-zinc-800 shadow-md">

        <label className="sr-only" htmlFor="reminder-title">
          Reminder title
        </label>
        <input
          id="reminder-title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Reminder title"
          className="w-full p-3 mb-4 bg-black border border-zinc-700 rounded-lg"
        />

        <div className="flex items-center gap-3 bg-black border border-zinc-700 rounded-lg p-3">
          <CalendarDays size={20} color="white" />

          <label className="sr-only" htmlFor="reminder-datetime">
            Reminder date and time
          </label>
          <input
            id="reminder-datetime"
            type="datetime-local"
            value={datetime}
            onChange={(e) => setDatetime(e.target.value)}
            className="bg-transparent flex-1 outline-none text-white"
          />
        </div>

        <button
          type="button"
          onClick={handleAdd}
          className="mt-4 w-full bg-purple-600 p-3 rounded-lg hover:bg-purple-700 transition"
        >
          Add Reminder
        </button>

      </div>

    </div>
  );
}
