import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import Home from "../Home";
import {
  requestNotificationPermission,
  scheduleNotification,
} from "../notifications";

vi.mock("../AnalogClock", () => ({
  default: () => <div aria-label="Clock">Clock</div>,
}));

vi.mock("../notifications", () => ({
  requestNotificationPermission: vi.fn(),
  scheduleNotification: vi.fn(),
}));

describe("Home", () => {
  beforeEach(() => {
    vi.mocked(requestNotificationPermission).mockResolvedValue(true);
  });

  it("does not add an incomplete reminder", async () => {
    const addReminder = vi.fn();
    const user = userEvent.setup();
    render(<Home addReminder={addReminder} />);

    await user.click(screen.getByRole("button", { name: "Add Reminder" }));

    expect(addReminder).not.toHaveBeenCalled();
    expect(requestNotificationPermission).not.toHaveBeenCalled();
  });

  it("adds, schedules, and clears a complete reminder", async () => {
    const addReminder = vi.fn();
    const user = userEvent.setup();
    render(<Home addReminder={addReminder} />);

    await user.type(screen.getByLabelText("Reminder title"), "Deploy NOX");
    fireEvent.change(screen.getByLabelText("Reminder date and time"), {
      target: { value: "2026-08-22T10:00" },
    });
    await user.click(screen.getByRole("button", { name: "Add Reminder" }));

    expect(addReminder).toHaveBeenCalledWith("Deploy NOX", "2026-08-22T10:00");
    expect(scheduleNotification).toHaveBeenCalledWith("Deploy NOX", "2026-08-22T10:00");
    expect(screen.getByLabelText("Reminder title")).toHaveValue("");
    expect(screen.getByLabelText("Reminder date and time")).toHaveValue("");
  });

  it("adds without scheduling when permission is denied", async () => {
    vi.mocked(requestNotificationPermission).mockResolvedValue(false);
    const addReminder = vi.fn();
    const user = userEvent.setup();
    render(<Home addReminder={addReminder} />);

    await user.type(screen.getByLabelText("Reminder title"), "Test NOX");
    fireEvent.change(screen.getByLabelText("Reminder date and time"), {
      target: { value: "2026-08-22T11:00" },
    });
    await user.click(screen.getByRole("button", { name: "Add Reminder" }));

    expect(addReminder).toHaveBeenCalledOnce();
    expect(scheduleNotification).not.toHaveBeenCalled();
  });
});
