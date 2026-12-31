import { useRoomQuery } from "@/store/api/room.api";
import { useState } from "react";
import { useParams } from "react-router";

export default function CollapseText() {
  const { id } = useParams();
  const { data: room } = useRoomQuery({ roomId: id as string });

  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="max-w-xs">
      <p className="text-foreground text-xs">
        {isOpen ? room?.description : room?.description.slice(0, 185) + "..."}{" "}
        <button
          className="text-blue-500 underline"
          onClick={() => setIsOpen((prev) => !prev)}
        >
          {isOpen ? "See less" : "See more"}
        </button>
      </p>
    </div>
  );
}
