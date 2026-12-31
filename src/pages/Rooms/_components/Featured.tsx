import Icon from "@/components/Icon";
import { useRoomsQuery } from "@/store/api/rooms.api";
import FeaturedCard from "./FeaturedCard";
import RoomCardSkelton from "./RoomCardSkelton";

export default function Featured() {
  const {
    data: rooms,
    isLoading,
    isError,
  } = useRoomsQuery({
    limit: 6,
    privacy: "PUBLIC",
    isFeatured: true,
  });

  if (isLoading)
    return (
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, index) => (
          <RoomCardSkelton key={index} />
        ))}
      </div>
    );

  if (isError)
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <Icon
          src="/svgs/undraw_warning.svg"
          className="text-muted-foreground mx-auto size-32"
        />
        <p className="text-muted-foreground mt-2 text-center text-sm">
          Failed to load rooms. Please try again later.
        </p>
      </div>
    );

  if (rooms?.length === 0)
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <Icon
          src="/svgs/undraw_empty.svg"
          className="text-muted-foreground mx-auto size-32"
        />
        <p className="text-muted-foreground mt-2 text-center text-sm">
          No rooms available at the moment.
        </p>
      </div>
    );

  return (
    <div className="grid gap-6 border-none sm:grid-cols-2 lg:grid-cols-3">
      {rooms &&
        rooms.length > 0 &&
        rooms.map((room) => <FeaturedCard key={room.id} room={room} />)}
    </div>
  );
}
