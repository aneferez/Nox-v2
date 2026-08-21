export const requestNotificationPermission = async () => {
  if (!("Notification" in window)) {
    alert("Notifications not supported");
    return false;
  }

  const permission = await Notification.requestPermission();
  return permission === "granted";
};

export const scheduleNotification = (
  title: string,
  datetime: string
) => {
  const targetTime = new Date(datetime).getTime();
  const now = Date.now();

  const delay = targetTime - now;

  if (delay <= 0 || !("Notification" in window)) return null;

  return window.setTimeout(() => {
    new Notification("⏰ Reminder", {
      body: title,
    });
  }, delay);
};
