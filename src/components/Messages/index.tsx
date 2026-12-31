import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { useMediaQuery } from "@/hooks/use-media-query";
import { useSearchParams } from "react-router";
import Icon from "../Icon";
import useModal from "../Modal/useModal";
import ChatList from "./_components/ChatList";
import MessageList from "./_components/MessageList";

import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";

export default function Messages() {
  const isMobile = useMediaQuery("(max-width: 768px)");

  const [searchParams] = useSearchParams();

  const modal = searchParams.get("modal");
  const receiverId = searchParams.get("receiverId");
  const { close, open } = useModal();

  const handleOpenChange = (open: boolean) => {
    if (!open) {
      close(["modal", "message", "new-chat", "chat"]);
    }
  };

  return (
    <>
      {isMobile ? (
        <Drawer
          modal={true}
          open={modal === "messages"}
          onOpenChange={handleOpenChange}
        >
          <DrawerTrigger
            className={`bg-card-background border-border flex size-4 cursor-pointer items-center justify-center rounded-full border p-3.5 lg:size-10 lg:p-4 ${modal === "messages" ? "bg-primary border-[#9DA3C7]" : ""}`}
            onClick={() => open([{ openId: "messages", modalId: "modal" }])}
          >
            <Icon
              src="/svgs/message.svg"
              className={`text-foreground size-4 lg:size-6 ${modal === "messages" ? "text-white" : ""}`}
            />
          </DrawerTrigger>
          <DrawerContent className="bg-card space-y-6 border-none pb-5 shadow-[0_0_13.1px_0_rgba(0,0,0,0.15)]">
            <DrawerHeader hidden>
              <DrawerTitle hidden />
              <DrawerDescription hidden />
            </DrawerHeader>
            <DrawerFooter hidden />
            {!receiverId && (
              <MessageList close={close} handleOpenChange={handleOpenChange} />
            )}
            {receiverId && <ChatList />}
          </DrawerContent>
        </Drawer>
      ) : (
        <Popover
          modal={true}
          open={modal === "messages"}
          onOpenChange={handleOpenChange}
        >
          <PopoverTrigger
            className={`bg-card-background border-border flex size-4 cursor-pointer items-center justify-center rounded-full border p-3.5 lg:size-10 lg:p-4 ${modal === "messages" ? "bg-primary border-[#9DA3C7]" : ""}`}
            onClick={() => open([{ openId: "messages", modalId: "modal" }])}
          >
            <Icon
              src="/svgs/message.svg"
              className={`text-foreground size-4 lg:size-6 ${modal === "messages" ? "text-white" : ""}`}
            />
          </PopoverTrigger>

          <PopoverContent
            align="end"
            className="bg-card mt-3.5 w-[450px] space-y-6 rounded-3xl border-none shadow-[0_0_13.1px_0_rgba(0,0,0,0.15)]"
          >
            {!receiverId && (
              <MessageList close={close} handleOpenChange={handleOpenChange} />
            )}
            {receiverId && <ChatList />}
          </PopoverContent>
        </Popover>
      )}
    </>
  );
}
