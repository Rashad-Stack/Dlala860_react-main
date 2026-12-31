import Icon from "@/components/Icon";
import { Button } from "@/components/ui/button";
import { useSendRequestMutation } from "@/store/api/follower.api";
import { toast } from "sonner";

export default function AddToFriend({
  disabled,
  userId,
}: {
  disabled: boolean;
  userId: string;
}) {
  const [sendRequest] = useSendRequestMutation();

  const handleAddFriend = async () => {
    const toastId = toast.loading("Sending friend request...");
    try {
      if (!userId) throw new Error("Invalid user ID");

      await sendRequest({ addresseeId: userId }).unwrap();
      toast.success("Friend request sent!", { id: toastId });
    } catch (error) {
      const err = error as Error;
      console.error("Failed to send friend request:", err);
      toast.error(err.message || "Failed to send friend request.", {
        id: toastId,
      });
    }
  };

  return (
    <Button
      variant={"outline"}
      size="icon"
      className="dark:border-border m-0 size-fit rounded-full border-[#B0D8B0] bg-[#E6F2E6] p-2"
      onClick={handleAddFriend}
      disabled={disabled}
    >
      <Icon src="/icons/add-user.svg" />
    </Button>
  );
}
