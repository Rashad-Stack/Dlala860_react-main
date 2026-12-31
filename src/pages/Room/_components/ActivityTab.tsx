import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ScrollArea } from "@/components/ui/scroll-area";

import Icon from "@/components/Icon";
import OpenModal from "@/components/Modal/OpenModal";
import { SfuModels, useCallStateHooks } from "@stream-io/video-react-sdk";

export default function ActivityTab() {
  const { useRemoteParticipants, useLocalParticipant } = useCallStateHooks();
  const remoteParticipants = useRemoteParticipants();
  const localParticipant = useLocalParticipant();

  console.log("remote perticepent", remoteParticipants);

  // Check if audio track is published (1 = audio)
  const hasAudio = localParticipant?.publishedTracks?.includes(
    SfuModels.TrackType.AUDIO,
  );

  // Check if video track is published (2 = video)
  const hasVideo = localParticipant?.publishedTracks?.includes(
    SfuModels.TrackType.VIDEO,
  );

  return (
    <div className="space-y-4">
      <h1 className="text-xl font-semibold">
        Participants ({[localParticipant, ...remoteParticipants].length})
      </h1>
      <ScrollArea className="h-[500px] w-full">
        <div className="space-y-6">
          <div className="flex items-center gap-2">
            <Avatar className="size-6">
              <AvatarImage
                src={localParticipant?.image}
                alt={localParticipant?.name}
              />
              <AvatarFallback>
                {localParticipant?.name.charAt(0)}
                {localParticipant?.name.charAt(1)}
              </AvatarFallback>
            </Avatar>
            <div className="flex w-full items-center justify-between gap-2">
              <p className="max-w-32 flex-1 truncate">
                {localParticipant?.name}
              </p>
              <div className="flex items-center gap-2">
                {hasAudio ? (
                  <Icon src="/icons/mic-on.svg" className="size-5" />
                ) : (
                  <Icon src="/icons/mic-off.svg" className="size-5" />
                )}

                {hasVideo ? (
                  <Icon src="/icons/camera.svg" className="size-5" />
                ) : (
                  <Icon src="/icons/off-camera.svg" className="size-5" />
                )}
                <div className="size-5" />
              </div>
            </div>
          </div>

          {remoteParticipants.map((participant) => {
            // Check if audio track is published (1 = audio)
            const hasAudio = participant?.publishedTracks?.includes(
              SfuModels.TrackType.AUDIO,
            );

            // Check if video track is published (2 = video)
            const hasVideo = participant?.publishedTracks?.includes(
              SfuModels.TrackType.VIDEO,
            );

            return (
              <div
                key={participant.userId}
                className="flex items-center gap-2"
              >
                <Avatar className="size-6">
                  <AvatarImage src={participant.image} alt={participant.name} />
                  <AvatarFallback>
                    {participant.name.charAt(0)}
                    {participant.name.charAt(1)}
                  </AvatarFallback>
                </Avatar>
                <div className="flex w-full items-center justify-between gap-2">
                  <p className="max-w-32 flex-1 truncate">{participant.name}</p>
                  <div className="flex items-center gap-2">
                    {hasAudio ? (
                      <Icon src="/icons/mic-on.svg" className="size-5" />
                    ) : (
                      <Icon src="/icons/mic-off.svg" className="size-5" />
                    )}

                    {hasVideo ? (
                      <Icon src="/icons/camera.svg" className="size-5" />
                    ) : (
                      <Icon src="/icons/off-camera.svg" className="size-5" />
                    )}
                    <OpenModal
                      query={[
                        {
                          modalId: "modal",
                          openId: "messages",
                        },
                        {
                          modalId: "receiverId",
                          openId: participant.userId,
                        },
                      ]}
                      className="cursor-pointer"
                    >
                      <Icon src="/icons/message.svg" className="size-5" />
                    </OpenModal>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </ScrollArea>
    </div>
  );
}
