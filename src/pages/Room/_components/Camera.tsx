import Icon from "@/components/Icon";
import { Button } from "@/components/ui/button";
import { useCall, useCallStateHooks } from "@stream-io/video-react-sdk";
import { useState } from "react";

export default function Camera() {
  const call = useCall();
  const { useCameraState } = useCallStateHooks();
  const { isMute } = useCameraState();

  const [isToggling, setIsToggling] = useState(false);

  const handleCameraClick = async () => {
    if (!call) return;

    setIsToggling(true);
    try {
      if (isMute) {
        await call.camera.enable();
      } else {
        await call.camera.disable();
      }
    } catch (error) {
      console.error("Error toggling camera:", error);
    } finally {
      setIsToggling(false);
    }
  };

  return (
    <Button
      variant="link"
      size="icon"
      className="text-accent-foreground"
      onClick={handleCameraClick}
      disabled={isToggling}
    >
      {isMute ? (
        <Icon src="/icons/off-camera.svg" className="size-6" />
      ) : (
        <Icon src="/icons/camera.svg" className="size-6" />
      )}
    </Button>
  );
}
