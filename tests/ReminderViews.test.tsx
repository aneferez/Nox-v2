import { render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import Reminders from "../Reminders";
import Timeline from "../Timeline";
import type { Reminder } from "../useReminders";

const reminders: Reminder[] = [
  { id: 1, title: "Morning", datetime: "2026-08-21T08:00:00.000Z" },
  { id: 2, title: "Evening", datetime: "2026-08-21T18:00:00.000Z" },
  { id: 3, title: "Tomorrow", datetime: "2026-08-22T08:00:00.000Z" },
];

describe("Reminders", () => {
  it("shows an empty state", () => {
    render(<Reminders reminders={[]} />);

    expect(screen.getByText("No reminders")).toBeInTheDocument();
  });

  it("renders every supplied reminder", () => {
    render(<Reminders reminders={reminders} />);

    expect(screen.getByText("Morning")).toBeInTheDocument();
    expect(screen.getByText("Evening")).toBeInTheDocument();
    expect(screen.getByText("Tomorrow")).toBeInTheDocument();
  });
});

describe("Timeline", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-08-21T12:00:00.000Z"));
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("shows only today's reminders in chronological order", () => {
    render(<Timeline reminders={reminders} updateReminder={vi.fn()} />);

    const items = screen.getAllByText(/Morning|Evening/);
    expect(items.map((item) => item.textContent)).toEqual(["Morning", "Evening"]);
    expect(screen.queryByText("Tomorrow")).not.toBeInTheDocument();
  });

  it("shows an empty state when today has no reminders", () => {
    render(
      <Timeline
        reminders={[reminders[2]]}
        updateReminder={vi.fn()}
      />,
    );

    expect(screen.getByText("No reminders today")).toBeInTheDocument();
  });
});
