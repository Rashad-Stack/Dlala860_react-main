import Icon from "@/components/Icon";
import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent } from "@/components/ui/card";
import JoinButton from "@/pages/Rooms/_components/JoinButton";
import { useRoomsQuery } from "@/store/api/rooms.api";
import { Link } from "react-router";

export default function FeaturedRooms() {
  const {
    data: rooms,
    isLoading,
    isError,
  } = useRoomsQuery({
    limit: 6,
    privacy: "PUBLIC",
    isFeatured: true,
  });

  if (isLoading) {
    return (
      <section>
        <div className="mb-4 flex items-center justify-between">
          <h1 className="text-xl font-semibold">Featured Rooms</h1>
        </div>
        {[...Array(3)].map((_, i) => (
          <Card key={i} className="border-border bg-card-background mb-4 border">
            <CardContent className="flex flex-col items-center justify-between gap-4 md:flex-row py-4">
              <div className="flex flex-col items-center gap-4 md:flex-row flex-1">
                <Skeleton className="h-10 w-10 rounded-full" />
                <div className="space-y-2 flex-1">
                  <Skeleton className="h-6 w-3/4" />
                  <Skeleton className="h-4 w-1/4" />
                </div>
              </div>
              <Skeleton className="h-10 w-24 rounded-md" />
            </CardContent>
          </Card>
        ))}
      </section>
    );
  }

  if (isError) {
    return (
      <section>
        <div className="mb-4 flex items-center justify-between">
          <h1 className="text-xl font-semibold">Featured Rooms</h1>
        </div>
        <div className="py-8 text-center">
          <p className="text-lg text-red-500">
            Failed to load featured rooms. Please try again later.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section>
      <div className="mb-4 flex items-center justify-between">
        <h1 className="text-xl font-semibold">Featured Rooms</h1>
        <div className="flex items-center justify-center gap-4">
          <Link to="/dashboard/rooms">
            <div className="bg-card-background border-border cursor-pointer rounded-full border p-2">
              <Icon src="/svgs/rotatarrow.svg" />
            </div>
          </Link>
        </div>
      </div>
      {rooms && rooms.length > 0 ? (
        rooms.map((room) => (
          <Card
            key={room.id}
            className="border-border bg-card-background mb-4 border animate-in fade-in duration-500"
          >
            <CardContent className="flex flex-col items-center justify-between gap-4 md:flex-row">
              <div className="flex flex-col items-center gap-4 md:flex-row">
                <div className="bg-white-background border-border rounded-full border p-2">
                  <Icon src="/icons/people.svg" className="size-6" />
                </div>
                <div className="text-center md:text-left">
                  <p className="text-xl font-medium">{room?.name}</p>
                  <span className="text-muted-foreground text-lg font-normal">
                    {room.memberships?.length} members
                  </span>
                </div>
              </div>
              <div>
                <JoinButton
                  buttonText="Join Again"
                  buttonStyle="!bg-[#008000] text-white"
                  room={room}
                />
              </div>
            </CardContent>
          </Card>
        ))
      ) : (
        <p className="text-muted-foreground text-center py-8">No featured rooms available</p>
      )}
    </section>
  );
}

// const studyHalls = [
//   {
//     id: 1,
//     name: "Main Study Hall 1",
//     members: 8,
//   },
//   {
//     id: 2,
//     name: "Solo Sprint",
//     members: 8,
//   },
//   {
//     id: 3,
//     name: "Speakers Corners",
//     members: 8,
//   },
//   {
//     id: 4,
//     name: "Main Study Hall 2",
//     members: 8,
//   },
// ];
