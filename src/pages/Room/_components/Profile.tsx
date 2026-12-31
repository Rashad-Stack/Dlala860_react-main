import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { useGetMeQuery } from "@/store/api/auth.api";
import type { StreamVideoParticipant } from "@stream-io/video-react-sdk";
import AddToFriend from "./AddToFriend";

interface ProfileProps {
  participant?: StreamVideoParticipant;
}

export default function Profile({ participant }: ProfileProps) {
  const { data: user } = useGetMeQuery();

  // console.log("participant--------------", participant);

  return (
    <div className="bg-card absolute top-14 right-2 z-50 hidden gap-2 rounded-xl p-2 group-hover:flex">
      <div className="size-20">
        <Avatar className="size-full rounded-md">
          <AvatarImage src={participant?.image} className="object-cover" />
          <AvatarFallback>{participant?.name.slice(0, 2)}</AvatarFallback>
        </Avatar>
      </div>
      <div>
        <h2>{participant?.name}</h2>
        <div className="flex items-center gap-2">
          <Badge className="text-foreground dark:bg-white-background border-[#ADDBFF] bg-[#EDF7FF]">
            Medical Student
          </Badge>

          <AddToFriend
            disabled={participant?.userId === user?.id}
            userId={participant?.userId || ""}
          />
        </div>
        <p className="text-foreground text-sm">
          Followers: <span className="font-medium">450</span>
        </p>
      </div>
    </div>
  );
}
