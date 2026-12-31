import useModal from "@/components/Modal/useModal";
import { ScrollArea } from "@/components/ui/scroll-area";
import { createChannelId } from "@/lib/utils";
import { useFollowersQuery } from "@/store/api/follower.api";
import { useChatContext } from "stream-chat-react";
import ParticipantCard from "./ParticipantCard";

export default function NewChats() {
  const { data: participants } = useFollowersQuery();
  const { client } = useChatContext();
  const { open } = useModal();

  // Create channel for a specific participant
  const handleCreateChannel = async (
    participant: NonNullable<typeof participants>[0],
  ) => {
    try {
      const participantId = participant.friend?.id || participant.id;

      const userId = client.userID;

      if (!userId) throw new Error("User not authenticated");

      if (!participantId) throw new Error("Participant ID is missing");

      // Ensure we're not creating a channel with ourselves
      if (participantId === userId)
        throw new Error("Cannot create channel with yourself");

      const channelId = createChannelId(userId, participantId);

      // Create or get existing channel with user information
      const channel = client.channel("messaging", channelId, {
        members: [userId, participantId],
      });

      // Initialize the channel (creates it if doesn't exist)
      await channel.watch();

      open([
        {
          modalId: "catId",
          openId: channelId,
        },
      ]);
    } catch (error) {
      console.error("Error creating channel:", error);
    }
  };

  return (
    <ScrollArea className="h-[400px] max-md:px-4 max-md:pb-6">
      {participants &&
        participants.length > 0 &&
        participants.map((participant) => (
          <button
            key={participant.id}
            onClick={() => handleCreateChannel(participant)}
          >
            <ParticipantCard participant={participant} />
          </button>
        ))}
    </ScrollArea>
  );
}
