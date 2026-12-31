import Icon from "@/components/Icon";
import OpenModal from "@/components/Modal/OpenModal";
import { Button } from "@/components/ui/button";
import { useState } from "react";

import type { StreamVideoParticipant } from "@stream-io/video-react-sdk";
import Profile from "./Profile";

interface CardActionsProps {
  participant?: StreamVideoParticipant;
}

export default function CardActions({ participant }: CardActionsProps) {
  const [IsProfileShow, setIsProfileShow] = useState<boolean>(false);

  return (
    <>
      <div className="bg-primary/60 bg-red-900 absolute top-2 right-2 hidden w-fit rounded-md transition-all duration-200 ease-in-out group-hover:flex">
        {/* pin button */}
        <Button
          variant="link"
          size="icon"
          className="m-0 bg-transparent p-0 text-white hover:bg-transparent"
        >
          <Icon src="/icons/pin.svg" className="size-4" />
        </Button>

        {/* emoji button */}
        <Button
          variant="link"
          size="icon"
          className="m-0 bg-transparent p-0 text-white hover:bg-transparent"
        >
          <Icon src="/icons/emoji.svg" className="size-4" />
        </Button>

        {/* full screen button */}
        <OpenModal
          query={[
            { modalId: "modal", openId: "participant-full-screen" },
            { modalId: "participantId", openId: participant?.userId || "" },
          ]}
        >
          <Button
            variant="link"
            size="icon"
            className="m-0 bg-transparent p-0 text-white hover:bg-transparent"
          >
            <Icon src="/icons/full-screen.svg" className="size-4" />
          </Button>
        </OpenModal>

        {/* profile button */}
        <Button
          variant="link"
          size="icon"
          className="m-0 bg-transparent p-0 text-white hover:bg-transparent"
          onClick={() => setIsProfileShow(!IsProfileShow)}
        >
          <Icon src="/icons/grid.svg" className="size-4" />
        </Button>
      </div>
      {IsProfileShow && <Profile participant={participant} />}
    </>
  );
}
