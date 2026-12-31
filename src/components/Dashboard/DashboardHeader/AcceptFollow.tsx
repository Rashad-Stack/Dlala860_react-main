import { Button } from "@/components/ui/button";
import { useAcceptRequestMutation } from "@/store/api/follower.api";
import { useReadNotificationMutation } from "@/store/api/notification.api";
import { toast } from "sonner";

export default function AcceptFollow({
  userId,
  notificationId,
}: {
  userId: string | null;
  notificationId?: string;
}) {
  const [acceptFollow, { isLoading: acceptingLoading }] =
    useAcceptRequestMutation();
  const [readNotification, { isLoading: readingLoading }] =
    useReadNotificationMutation();

  const handleAccept = async () => {
    const toastId = toast.loading("Accepting follow request...");
    try {
      if (!userId || !notificationId) {
        throw new Error("Invalid user ID or notification ID");
      }

      await acceptFollow({ requestId: userId }).unwrap();
      await readNotification({ id: notificationId }).unwrap();
      toast.success("Follow request accepted!", { id: toastId });
    } catch (error) {
      const err = error as Error;
      toast.error(err.message || "Failed to accept follow request", {
        id: toastId,
      });
      console.error("Error accepting follow request:", error);
      // Optionally, show an error message
    }
  };

  return (
    <Button
      className="rounded-md px-2 py-1 text-base font-normal text-white"
      onClick={handleAccept}
      disabled={acceptingLoading || readingLoading} // You can manage loading state if needed
    >
      Follow Back
    </Button>
  );
}
