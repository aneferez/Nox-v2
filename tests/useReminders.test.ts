import { act, renderHook, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import useReminders, {
  REMINDERS_STORAGE_KEY,
  type Reminder,
} from "../useReminders";

describe("useReminders", () => {
  beforeEach(() => {
    vi.spyOn(Date, "now").mockReturnValue(1_725_000_000_000);
  });

  it("starts with no reminders when storage is empty", () => {
    const { result } = renderHook(() => useReminders());

    expect(result.current.reminders).toEqual([]);
  });

  it("hydrates reminders from localStorage", () => {
    const stored: Reminder[] = [
      { id: 7, title: "Review tests", datetime: "2026-08-22T04:30:00.000Z" },
    ];
    window.localStorage.setItem(REMINDERS_STORAGE_KEY, JSON.stringify(stored));

    const { result } = renderHook(() => useReminders());

    expect(result.current.reminders).toEqual(stored);
  });

  it("adds a reminder and persists it", async () => {
    const { result } = renderHook(() => useReminders());

    act(() => {
      result.current.addReminder("Ship NOX", "2026-08-22T10:00");
    });

    expect(result.current.reminders).toEqual([
      {
        id: 1_725_000_000_000,
        title: "Ship NOX",
        datetime: new Date("2026-08-22T10:00").toISOString(),
      },
    ]);

    await waitFor(() => {
      expect(JSON.parse(window.localStorage.getItem(REMINDERS_STORAGE_KEY) ?? "[]")).toEqual(
        result.current.reminders,
      );
    });
  });

  it("updates only the selected reminder", () => {
    window.localStorage.setItem(
      REMINDERS_STORAGE_KEY,
      JSON.stringify([
        { id: 1, title: "First", datetime: "2026-08-22T04:30:00.000Z" },
        { id: 2, title: "Second", datetime: "2026-08-22T05:30:00.000Z" },
      ]),
    );
    const { result } = renderHook(() => useReminders());

    act(() => {
      result.current.updateReminder(2, { title: "Updated" });
    });

    expect(result.current.reminders).toEqual([
      { id: 1, title: "First", datetime: "2026-08-22T04:30:00.000Z" },
      { id: 2, title: "Updated", datetime: "2026-08-22T05:30:00.000Z" },
    ]);
  });

  it("recovers safely from invalid stored JSON", () => {
    window.localStorage.setItem(REMINDERS_STORAGE_KEY, "not-json");

    const { result } = renderHook(() => useReminders());

    expect(result.current.reminders).toEqual([]);
  });
});
