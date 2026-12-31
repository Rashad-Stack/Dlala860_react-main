import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import type { TFollower } from "@/types";

interface MessageCardProps {
  participant: TFollower;
}

export default function ParticipantCard({ participant }: MessageCardProps) {
  return (
    <div className="dark:bg-input my-4 flex h-20 cursor-pointer items-center gap-2 rounded-md p-3 not-last:border-b">
      <Avatar className="size-12">
        <AvatarImage src={participant?.friend?.avatarUrl} alt="Avatar" />
        <AvatarFallback>
          {participant?.friend?.name.charAt(0).toUpperCase()}
        </AvatarFallback>
      </Avatar>
      <div className="w-full space-y-2">
        <div className="flex justify-between">
          <h2 className="text-sm font-medium">{participant?.friend?.name}</h2>
        </div>
      </div>
    </div>
  );
}
