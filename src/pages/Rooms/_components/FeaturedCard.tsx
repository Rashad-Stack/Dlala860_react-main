import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import LoadingDemo from "@/components/Shared/LoadingDemo";
import { cn } from "@/lib/utils";
import type { TRoom } from "@/types";
import DeleteRoom from "./DeleteRoom";
import JoinButton from "./JoinButton";
import { useGetMeQuery } from "@/store/api/auth.api";

interface FeaturedCardProps {
  room: TRoom;
  isMyRoom?: boolean;
}

export default function FeaturedCard({ room, isMyRoom }: FeaturedCardProps) {
  const { data: me, isLoading } = useGetMeQuery();

  // Show loading state while fetching user data
  if (isLoading) {
    return <LoadingDemo />;
  }

  const roomCreatorEmail = room?.creator?.email;
  const userEmail = me?.email;
  const isCreator = roomCreatorEmail === userEmail;

  return (
    <Card className="rounded-xl border-none py-6">
      <CardHeader>
        <div className="mb-1 flex items-center justify-between gap-2">
          <CardTitle className="text-xl font-medium">{room.name}</CardTitle>
          {/* Show delete button only if user is the creator */}
          {(isMyRoom && isCreator) && <DeleteRoom roomId={room.id} />}
        </div>
        {room.topic && (
          <CardDescription className="text-muted-foreground text-sm">
            Topic: {room.topic}
          </CardDescription>
        )}
        <div className="mt-2 flex items-center gap-2">
          <Badge
            className={cn(
              "border-[#008000]/20 bg-[#e6f2e6] px-4 py-1 text-xs text-[#008000] capitalize",
              {
                "border-[#E9B13B]/20 bg-[#7E7C94] text-[#fcb51c]":
                  room.privacy === "PRIVATE",
              },
            )}
          >
            {room.privacy.toLowerCase()}
          </Badge>

          <Badge className="bg-border/30 text-primary border-border/40 dark:text-foreground px-4 py-1 text-xs capitalize">
            {room.roomType.toString().toLowerCase().replaceAll("_", " ")}
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground mb-3.5 line-clamp-4 text-sm">
          Description: {room?.description}
        </p>
      </CardContent>

      <CardFooter className="mt-auto flex flex-col items-start gap-4">
        <div className="flex items-center gap-4">
          {room?.memberships && room?.memberships?.length > 0 ? (
            <>
              <div className="*:data-[slot=avatar]:ring-background flex -space-x-2 *:data-[slot=avatar]:ring-2 *:data-[slot=avatar]:ring-offset-0">
                {room.memberships.slice(0, 5).map((member) => (
                  <Avatar key={member.user.username} className="h-8 w-8">
                    <AvatarImage
                      src={member.user.avatarUrl}
                      alt={member.user.name}
                      className="object-cover"
                    />
                    <AvatarFallback>
                      {member.user.name.slice(0, 2)}
                    </AvatarFallback>
                  </Avatar>
                ))}
              </div>
              <p>{room?.memberships && room?.memberships.length} members</p>
            </>
          ) : (
            <p>No active members yet. Be the first to join!</p>
          )}
        </div>

        <JoinButton room={room} />
      </CardFooter>
    </Card>
  );
}
