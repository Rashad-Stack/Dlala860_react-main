import { SiteHeader } from "@/components/Dashboard/DashboardHeader";
import Modals from "@/components/Modal";
import PageLoader from "@/components/Shared/PageLoader";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import StreamProvider from "@/pages/Room/_components/Provider";
import { useActiveFriendsSocketQuery } from "@/store/api/activeFriends.api";
import { useGetMeQuery } from "@/store/api/auth.api";
import {
  useNotificationQuery,
  useNotificationSSEQuery,
} from "@/store/api/notification.api";
import { ThemeProvider } from "@/theme";
import {
  requestNotificationPermission,
  showBrowserNotification,
} from "@/utils/notification";
import { useEffect, useRef } from "react";
import { Navigate, Outlet } from "react-router";
import { toast } from "sonner";

export default function DashboardLayout() {
  const { data: user, isLoading, isError } = useGetMeQuery();
  // SSE connection for real-time updates (this triggers refetch of notifications)
  useNotificationSSEQuery();

  // Socket connection for active friends (manages connection in Redux)
  useActiveFriendsSocketQuery();

  // Actual notification data (this gets refetched when SSE receives events)
  const { data: notificationData } = useNotificationQuery();

  const lastNotificationIdRef = useRef<string | null>(null);
  const initialLoadRef = useRef<boolean>(true);

  // Request notification permission on mount
  useEffect(() => {
    requestNotificationPermission();
  }, []);

  // Show notification when a new one arrives
  useEffect(() => {
    const notifications = notificationData?.notifications;

    if (notifications && notifications.length > 0) {
      const latestNotification = notifications[0];

      // Skip showing notification on initial load
      if (initialLoadRef.current) {
        lastNotificationIdRef.current = latestNotification.id;
        initialLoadRef.current = false;
        return;
      }

      // Only show notification if it's a new one we haven't shown yet
      if (
        latestNotification.id &&
        latestNotification.id !== lastNotificationIdRef.current
      ) {
        lastNotificationIdRef.current = latestNotification.id;

        showBrowserNotification(latestNotification.title, {
          body: latestNotification.body || "",
          icon: "/android-chrome-192x192.png",
          badge: "/favicon-32x32.png",
        });

        toast.success(latestNotification.title, {
          description: latestNotification.body || "",
        });
      }
    }
  }, [notificationData]);

  if (isLoading) {
    return <PageLoader />;
  }
   


  if (!isLoading && !isError && !user) {
  return <Navigate to="/" replace />;
}

  if (isError) {
    throw new Error("Failed to fetch user data");
  }

  return (
    <ThemeProvider>
      <StreamProvider>
        <div className="[--header-height:calc(--spacing(14))]">
          <SidebarProvider className="flex flex-col">
            <SiteHeader />
            <div className="flex flex-1">
              {/* <AppSidebar /> */}
              <SidebarInset className="p-4 md:p-6 lg:p-10">
                <Outlet />
              </SidebarInset>
            </div>
          </SidebarProvider>
        </div>
        <Modals />
      </StreamProvider>
    </ThemeProvider>
  );
}
