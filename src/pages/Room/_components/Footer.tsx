import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { useRoomQuery } from "@/store/api/room.api";
import { useParams } from "react-router";
import CollapseText from "./CollapseText";
import Focus from "./Focus";
import GroupMessage from "./GroupMessage";
import LeaveRoom from "./LeaveRoom";
import Pagination from "./Pagination";

export default function Footer({ solo }: { solo?: boolean }) {
  const { id } = useParams();
  const { data: room } = useRoomQuery({ roomId: id as string });

  return (
    <div
      className={cn(
        "container mx-auto flex flex-col items-center justify-between space-y-4 md:flex-row md:space-y-0",
      )}
    >
      <div className="">
        <div className="flex items-center gap-4">
          <h1 className="text-[22px] font-bold">{room?.name}</h1>

          <Badge
            className={cn(
              "border-[#008000]/20 bg-[#e6f2e6] px-4 py-1 text-xs text-[#008000] capitalize",
              {
                "border-[#E9B13B]/20 bg-[#7E7C94] text-[#fcb51c]":
                  room?.privacy === "PRIVATE",
              },
            )}
          >
            {room?.privacy.toLowerCase()}
          </Badge>
        </div>
        <div>
          <div className="flex gap-1 py-1 text-xs text-gray-300">
            <span>Creator:</span>
            <h3>{room?.creator.name}</h3>
          </div>
        </div>
        <CollapseText />
      </div>
      {!solo && <Pagination totalPages={12} />}

      <div className={cn("flex min-w-xs items-center space-x-4 ")}>
        <Focus />
        <GroupMessage />
        <LeaveRoom />
      </div>
    </div>
  );
}
