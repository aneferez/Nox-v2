import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  requestNotificationPermission,
  scheduleNotification,
} from "../notifications";

describe("notifications", () => {
  const originalNotification = window.Notification;

  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-08-21T10:00:00.000Z"));
  });

  afterEach(() => {
    vi.useRealTimers();
    Object.defineProperty(window, "Notification", {
      configurable: true,
      writable: true,
      value: originalNotification,
    });
  });

  it("returns false when notifications are unavailable", async () => {
    Reflect.deleteProperty(window, "Notification");
    const alertSpy = vi.spyOn(window, "alert").mockImplementation(() => undefined);

    await expect(requestNotificationPermission()).resolves.toBe(false);
    expect(alertSpy).toHaveBeenCalledWith("Notifications not supported");
  });

  it("returns true when permission is granted", async () => {
    const requestPermission = vi.fn().mockResolvedValue("granted");
    Object.defineProperty(window, "Notification", {
      configurable: true,
      value: Object.assign(vi.fn(), { requestPermission }),
    });

    await expect(requestNotificationPermission()).resolves.toBe(true);
    expect(requestPermission).toHaveBeenCalledOnce();
  });

  it("schedules a future browser notification", () => {
    const notificationConstructor = vi.fn();
    Object.defineProperty(window, "Notification", {
      configurable: true,
      value: notificationConstructor,
    });

    const timerId = scheduleNotification("Stand up", "2026-08-21T10:01:00.000Z");
    expect(timerId).not.toBeNull();

    vi.advanceTimersByTime(60_000);

    expect(notificationConstructor).toHaveBeenCalledWith("⏰ Reminder", {
      body: "Stand up",
    });
  });

  it("does not schedule reminders in the past", () => {
    Object.defineProperty(window, "Notification", {
      configurable: true,
      value: vi.fn(),
    });

    expect(scheduleNotification("Old", "2026-08-21T09:59:00.000Z")).toBeNull();
    expect(vi.getTimerCount()).toBe(0);
  });
});
