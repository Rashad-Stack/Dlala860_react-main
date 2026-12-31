import Icon from "@/components/Icon";
import OpenModal from "@/components/Modal/OpenModal";
import { Button } from "@/components/ui/button";
import { useGetMeQuery } from "@/store/api/auth.api";
import type { StreamVideoParticipant } from "@stream-io/video-react-sdk";
import { ParticipantView, SfuModels } from "@stream-io/video-react-sdk";
import CardActions from "./CardActions";

interface ParticipantCardProps {
  participant?: StreamVideoParticipant;
  inx?: number;
}

export default function ParticipantCard({ participant }: ParticipantCardProps) {
  const { data: user } = useGetMeQuery();

  // Check if audio track is published (1 = audio)
  const hasAudio = participant?.publishedTracks?.includes(
    SfuModels.TrackType.AUDIO,
  );

  // Check if video track is published (2 = video)
  const hasVideo = participant?.publishedTracks?.includes(
    SfuModels.TrackType.VIDEO,
  );

  // console.log("participant--------------", inx, participant);
  // console.log("user--------------", user);
  return (
    <div
      className="group relative flex h-[200px] flex-col justify-between overflow-hidden rounded-lg bg-gray-200 shadow-md"
      style={{
        backgroundImage: hasVideo ? undefined : `url(${participant?.image})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Render video if available */}
      {hasVideo && participant && (
        <ParticipantView
          participant={participant}
          className="absolute inset-0 h-full w-full object-cover"
        />
      )}

      {/* Always render audio for remote participants */}
      {!participant?.isLocalParticipant && participant?.audioStream && (
        <audio
          autoPlay
          playsInline
          ref={(audioElement) => {
            if (audioElement && participant.audioStream) {
              audioElement.srcObject = participant.audioStream;
            }
          }}
        />
      )}
      <CardActions participant={participant} />
      <div
        className="absolute inset-x-0 bottom-0 flex h-20 items-end justify-between p-2"
        style={{
          background:
            "linear-gradient(0deg, #131313 0%, rgba(65,65,65,0.86) 39.12%, rgba(94,94,94,0.69) 64.24%, rgba(108,108,108,0.34) 83.19%, rgba(121,121,121,0.03) 100%)",
        }}
      >
        {/*name */}
        <h3 className="-mt-4 py-3 text-sm font-bold text-white">
          {participant?.name}
        </h3>

        {/* action buttons */}
        <div className="flex items-end gap-2">
          {participant?.userId !== user?.id && (
            <OpenModal
              query={[
                {
                  modalId: "modal",
                  openId: "messages",
                },
                {
                  modalId: "receiverId",
                  openId: participant?.userId || "",
                },
              ]}
            >
              <Button
                // onClick={() => console.log(participant?.userId)}
                variant="ghost"
                size="icon"
                className="m-0 bg-transparent p-0 text-white hover:bg-transparent"
              >
                <Icon src="/icons/message.svg" className="size-5" />
              </Button>
            </OpenModal>
          )}
          {/* cards audio icon */}
          <Button
            variant="ghost"
            size="icon"
            className="m-0 bg-transparent p-0 text-white hover:bg-transparent"
          >
            {hasAudio ? (
              <Icon src="/icons/mic-on.svg" className="size-5" />
            ) : (
              <Icon src="/icons/mic-off.svg" className="size-5" />
            )}
          </Button>

          {/* vidoe icon */}
          <Button
            variant="ghost"
            size="icon"
            className="m-0 bg-transparent p-0 text-white hover:bg-transparent"
          >
            {hasVideo ? (
              <Icon src="/icons/camera.svg" className="size-5" />
            ) : (
              <Icon src="/icons/off-camera.svg" className="size-5" />
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}
