import Icon from "@/components/Icon";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import type { IMessage } from ".";

interface MessageProps {
  message: IMessage;
}

export default function Message({ message }: MessageProps) {
  return (
    <div key={message.id} className="flex items-start gap-3 not-last:mb-6">
      <Avatar>
        <AvatarImage src={message.avatar} alt={message.name} />
        <AvatarFallback>{message.name.charAt(0)}</AvatarFallback>
      </Avatar>

      <div className="space-y-2">
        <p className="font-semibold">{message.name}</p>
        <p className="bg-ring dark:bg-input rounded-md p-2 text-sm font-light">
          {message.message}
        </p>
        <div className="flex justify-between">
          <Button
            variant={"outline"}
            size={"icon"}
            className="dark:bg-input size-6 rounded-full"
          >
            <Icon src="/icons/emoji.svg" className="size-[14px]" />
          </Button>

          <Button
            variant={"outline"}
            size={"icon"}
            className="dark:bg-input size-6 rounded-full"
          >
            <Icon src="/icons/report.svg" className="size-[14px]" />
          </Button>
        </div>
      </div>
    </div>
  );
}
