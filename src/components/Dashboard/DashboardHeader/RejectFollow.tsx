import { Button } from "@/components/ui/button";
import { useRejectRequestMutation } from "@/store/api/follower.api";
import { useReadNotificationMutation } from "@/store/api/notification.api";
import { toast } from "sonner";

export default function RejectFollow({
  userId,
  notificationId,
}: {
  userId?: string | null;
  notificationId?: string;
}) {
  const [rejectFollow, { isLoading: rejectedLoading }] =
    useRejectRequestMutation();
  const [readNotification, { isLoading: readingLoading }] =
    useReadNotificationMutation();

  const handleReject = async () => {
    const toastId = toast.loading("Rejecting follow request...");
    try {
      if (!userId || !notificationId) {
        throw new Error("Invalid user ID or notification ID");
      }

      await rejectFollow({ requestId: userId }).unwrap();
      await readNotification({ id: notificationId }).unwrap();
      toast.success("Follow request rejected!", { id: toastId });
    } catch (error) {
      const err = error as Error;
      toast.error(err.message || "Failed to reject follow request", {
        id: toastId,
      });
      console.error("Error rejecting follow request:", error);
      // Optionally, show an error message
    }
  };

  return (
    <Button
      variant="outline"
      className="text-primary border-border dark:border-card rounded-md px-2 py-1 text-base font-normal dark:bg-transparent dark:text-white"
      onClick={handleReject}
      disabled={rejectedLoading || readingLoading} // You can manage loading state if needed
    >
      Decline
    </Button>
  );
}
