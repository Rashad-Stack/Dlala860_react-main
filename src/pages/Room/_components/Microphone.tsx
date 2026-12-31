import Icon from "@/components/Icon";
import { Button } from "@/components/ui/button";
import { useCall, useCallStateHooks } from "@stream-io/video-react-sdk";
import { useState } from "react";

export default function Microphone() {
  const call = useCall();
  const { useMicrophoneState } = useCallStateHooks();
  const { isMute } = useMicrophoneState();
  const [isToggling, setIsToggling] = useState(false);

  const handleMicrophoneClick = async () => {
    if (!call) return;

    setIsToggling(true);
    try {
      if (isMute) {
        await call.microphone.enable();
      } else {
        await call.microphone.disable();
      }
    } catch (error) {
      console.error("Error toggling microphone:", error);
    } finally {
      setIsToggling(false);
    }
  };

  return (
    <Button
      variant="link"
      size="icon"
      className="text-accent-foreground"
      onClick={handleMicrophoneClick}
      disabled={isToggling}
    >
      {isMute ? (
        <Icon src="/icons/mic-off.svg" className="size-6" />
      ) : (
        <Icon src="/icons/mic-on.svg" className="size-6" />
      )}
    </Button>
  );
}
