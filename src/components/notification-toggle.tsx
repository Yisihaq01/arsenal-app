"use client";

import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";

function urlBase64ToUint8Array(base64String: string) {
  const padding = "=".repeat((4 - (base64String.length % 4)) % 4);

  const base64 = (base64String + padding)
    .replace(/-/g, "+")
    .replace(/_/g, "/");

  const rawData = window.atob(base64);

  return Uint8Array.from(
    [...rawData].map((character) => character.charCodeAt(0))
  );
}

export default function NotificationToggle() {
  const [supported, setSupported] = useState(true);
  const [enabled, setEnabled] = useState(false);
  const [permission, setPermission] =
    useState<NotificationPermission>("default");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function checkNotificationStatus() {
      if (
        !("Notification" in window) ||
        !("serviceWorker" in navigator) ||
        !("PushManager" in window)
      ) {
        setSupported(false);
        setLoading(false);
        return;
      }

      setPermission(Notification.permission);

      try {
        const registration =
          await navigator.serviceWorker.ready;

        const subscription =
          await registration.pushManager.getSubscription();

        setEnabled(Boolean(subscription));
      } catch (error) {
        console.error(
          "Unable to check push subscription:",
          error
        );
      } finally {
        setLoading(false);
      }
    }

    checkNotificationStatus();
  }, []);

  async function enableNotifications() {
    try {
      setLoading(true);

      let currentPermission = Notification.permission;

      if (currentPermission === "default") {
        currentPermission =
          await Notification.requestPermission();

        setPermission(currentPermission);
      }

      if (currentPermission !== "granted") {
        setPermission(currentPermission);
        return;
      }

      const publicKey =
        process.env.NEXT_PUBLIC_VAPID_KEY;

      if (!publicKey) {
        throw new Error(
          "NEXT_PUBLIC_VAPID_KEY is missing."
        );
      }

      const registration =
        await navigator.serviceWorker.ready;

      let subscription =
        await registration.pushManager.getSubscription();

      if (!subscription) {
        subscription =
          await registration.pushManager.subscribe({
            userVisibleOnly: true,
            applicationServerKey:
              urlBase64ToUint8Array(publicKey),
          });
      }

      const response = await fetch(
        "/api/push/subscribe",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(subscription),
        }
      );

      if (!response.ok) {
        throw new Error(
          "Unable to save push subscription."
        );
      }

      setEnabled(true);
      setPermission("granted");
    } catch (error) {
      console.error(
        "Unable to enable notifications:",
        error
      );
    } finally {
      setLoading(false);
    }
  }

  async function disableNotifications() {
    try {
      setLoading(true);

      const registration =
        await navigator.serviceWorker.ready;

      const subscription =
        await registration.pushManager.getSubscription();

      if (!subscription) {
        setEnabled(false);
        return;
      }

      const response = await fetch(
        "/api/push/unsubscribe",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            endpoint: subscription.endpoint,
          }),
        }
      );

      if (!response.ok) {
        throw new Error(
          "Unable to remove push subscription."
        );
      }

      await subscription.unsubscribe();

      setEnabled(false);
    } catch (error) {
      console.error(
        "Unable to disable notifications:",
        error
      );
    } finally {
      setLoading(false);
    }
  }

  if (!supported) {
    return (
      <p className="text-sm text-white/60">
        Push notifications are not supported in this browser.
      </p>
    );
  }

  if (permission === "denied") {
    return (
      <p className="text-sm text-white/60">
        Notifications are blocked in your browser settings.
      </p>
    );
  }

  return (
    <Button
      type="button"
      onClick={
        enabled
          ? disableNotifications
          : enableNotifications
      }
      disabled={loading}
    >
      {loading
        ? "Checking..."
        : enabled
          ? "Disable notifications"
          : "Enable notifications"}
    </Button>
  );
}