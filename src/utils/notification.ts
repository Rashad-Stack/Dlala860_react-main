export const requestNotificationPermission = async (): Promise<boolean> => {
  if (!("Notification" in window)) {
    // console.warn("This browser does not support notifications");
    return false;
  }

  if (Notification.permission === "granted") {
    return true;
  }

  if (Notification.permission !== "denied") {
    try {
      const permission = await Notification.requestPermission();
      // console.log("Notification permission:", permission);
      return permission === "granted";
    } catch {
      // console.error("Error requesting notification permission:", error);
      return false;
    }
  }

  // console.warn("Notification permission is denied");
  return false;
};

export const showBrowserNotification = (
  title: string,
  options?: NotificationOptions,
) => {
  if (!("Notification" in window)) {
    // console.warn("This browser does not support notifications");
    return;
  }

  if (Notification.permission !== "granted") {
    /* console.warn(
      "Cannot show notification. Permission is:",
      Notification.permission,
    ); */
    return;
  }

  try {
    const notification = new Notification(title, {
      icon: "/android-chrome-192x192.png",
      badge: "/favicon-32x32.png",
      ...options,
    });

    notification.onclick = () => {
      window.focus();
      notification.close();
    };

    // console.log("Notification shown:", title);
    return notification;
  } catch {
    // console.error("Error showing notification:", error);
  }
};
