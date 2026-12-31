import Search from "@/assets/svgs/search.svg?react";
import Icon from "@/components/Icon";
import OpenModal from "@/components/Modal/OpenModal";
import { Avatar, AvatarImage } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { useAppSelector } from "@/hooks";
import { cn } from "@/lib/utils";
import type { ActiveUser } from "@/store/slices/activeFriends.slice";
import { useEffect, useMemo, useRef, useState } from "react";

export default function OnlineFriends() {
  // Get active friends state from Redux (managed by DashboardLayout)
  const { users, isConnected, connectionStatus, currentUserId } =
    useAppSelector((state) => state.activeFriends);



  const [searchQuery, setSearchQuery] = useState("");
  const [focusedIndex, setFocusedIndex] = useState<number>(-1);
  const [hoveredIndex, setHoveredIndex] = useState<number>(-1);
  const friendRefs = useRef<(HTMLDivElement | null)[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);

  // Convert users object to array and filter out current user
  const activeUsersArray = useMemo<ActiveUser[]>(
    () => Object.values(users).filter((user) => user.id !== currentUserId),
    [users, currentUserId],
  );

  // Debug: Log when users change
  useEffect(() => {
    console.log("📊 Active users updated:", {
      totalUsers: Object.keys(users).length,
      currentUserId,
      usersExcludingSelf: activeUsersArray.length,
      userIds: Object.keys(users),
      fullUserData: users, // Log full user data to see all fields
    });
  }, [users, currentUserId, activeUsersArray.length]);

  // Get the count of active users
  const activeUsersCount = activeUsersArray.length;

  // Filter active friends based on search query
  const filteredFriends = useMemo(() => {
    if (activeUsersArray.length === 0) return [];

    if (!searchQuery.trim()) {
      return activeUsersArray;
    }

    const query = searchQuery.toLowerCase();

    return activeUsersArray.filter((user) => {
      const username = user.username?.toLowerCase() || "";
      const name = user.name?.toLowerCase() || "";
      const email = user.email?.toLowerCase() || "";

      return (
        username.includes(query) ||
        name.includes(query) ||
        email.includes(query)
      );
    });
  }, [activeUsersArray, searchQuery]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!filteredFriends || filteredFriends.length === 0) return;

      switch (e.key) {
        case "ArrowDown":
          e.preventDefault();
          setFocusedIndex((prev) => {
            const nextIndex = prev < filteredFriends.length - 1 ? prev + 1 : 0;
            friendRefs.current[nextIndex]?.scrollIntoView({
              behavior: "smooth",
              block: "nearest",
            });
            return nextIndex;
          });
          break;

        case "ArrowUp":
          e.preventDefault();
          setFocusedIndex((prev) => {
            const nextIndex = prev > 0 ? prev - 1 : filteredFriends.length - 1;
            friendRefs.current[nextIndex]?.scrollIntoView({
              behavior: "smooth",
              block: "nearest",
            });
            return nextIndex;
          });
          break;

        case "Enter":
          if (focusedIndex >= 0 && focusedIndex < filteredFriends.length) {
            // Will open message modal when chat is implemented
            const user = filteredFriends[focusedIndex];
            console.log("Open chat with:", user.name || user.username);
          }
          break;

        case "Escape":
          setFocusedIndex(-1);
          break;
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [filteredFriends, focusedIndex]);

  // Reset focused index when filtered friends change
  useEffect(() => {
    setFocusedIndex(-1);
  }, [filteredFriends]);

  return (
    <section className="" ref={containerRef} tabIndex={0}>
      <div className="mb-4 flex h-full items-center justify-between">
        <h1 className="text-sm sm:text-base xl:text-xl font-semibold">Friends on Study Hall</h1>
        <div className="flex items-center gap-2">
          {/* Connection status indicator */}
          <div className="flex items-center gap-1.5">
            <div
              className={cn(
                "h-2 w-2 rounded-full",
                isConnected ? "bg-green-500" : "bg-red-500",
              )}
            />
            <span className="text-muted-foreground text-xs">
              {activeUsersCount} online
            </span>
          </div>
          <OpenModal query={[{ modalId: "modal", openId: "messages" }]}>
            <button className="bg-card-background border-border cursor-pointer rounded-full border p-2 transition-transform hover:scale-110">
              <Icon src="/svgs/rotatarrow.svg" />
            </button>
          </OpenModal>
        </div>
      </div>

      {/* Search Input */}
      <div className="relative mb-4">
        <Search className="pointer-events-none absolute top-1/2 left-2 size-4 -translate-y-1/2 opacity-50 select-none" />
        <Input
          id="search-friends"
          type="text"
          placeholder="Search friends..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="dark:bg-input dark:border-border h-10 pl-8 placeholder:text-xs"
        />
      </div>

      {/* Friends List */}
      <div className="space-y-2">
        {!isConnected && connectionStatus === "Disconnected" ? (
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex items-center justify-between p-3">
                <div className="flex items-center gap-3 flex-1">
                  <Skeleton className="h-10 w-10 rounded-full" />
                  <div className="flex flex-col gap-2 flex-1">
                    <Skeleton className="h-5 w-24" />
                    <Skeleton className="h-3 w-16" />
                  </div>
                </div>
                <Skeleton className="h-6 w-6 rounded-full" />
              </div>
            ))}
          </div>
        ) : filteredFriends && filteredFriends.length > 0 ? (
          filteredFriends.map((user, index) => {
            const displayName = user.name || user.username || "Unknown";

            return (
              <div
                key={user.id}
                ref={(el) => {
                  friendRefs.current[index] = el;
                }}
                className={cn(
                  "group flex cursor-pointer items-center justify-between rounded-lg p-3 transition-all duration-200",
                  "hover:scale-[1.02] hover:bg-gray-200 hover:shadow-sm dark:hover:bg-gray-800",
                  {
                    "ring-primary/50 bg-gray-100 shadow-md dark:bg-gray-800":
                      focusedIndex === index,
                    "bg-gray-100 dark:bg-gray-800/50":
                      hoveredIndex === index && focusedIndex !== index,
                  },
                )}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(-1)}
                onClick={() => setFocusedIndex(index)}
                tabIndex={0}
                role="button"
                aria-label={`Chat with ${displayName}`}
              >
                <div className="flex items-center gap-3">
                  <div className="relative">
                    {user.avatarUrl ? (
                      <Avatar className="rounded-full bg-gray-700 transition-transform group-hover:scale-110">
                        <AvatarImage
                          src={user.avatarUrl}
                          alt={`${displayName}'s avatar`}
                          className="h-10 w-10"
                        />
                      </Avatar>
                    ) : (
                      <div className="h-10 w-10 rounded-full bg-gray-300 transition-transform group-hover:scale-110 dark:bg-gray-600" />
                    )}
                    {/* Online status indicator */}
                    <div className="border-background absolute right-0 bottom-0 h-3 w-3 rounded-full border-2 bg-green-500" />
                  </div>
                  <div className="flex flex-col">
                    <span className="group-hover:text-primary text-sm sm:text-base  md:text-[17px] xl:text-lg font-normal capitalize transition-colors">
                      {displayName}
                    </span>
                    {user.username && user.name && (
                      <span className="text-muted-foreground text-sm">
                        @{user.username}
                      </span>
                    )}
                  </div>
                </div>
                <OpenModal
                  query={[
                    { modalId: "modal", openId: "messages" },
                    { modalId: "receiverId", openId: user.id },
                  ]}
                >
                  <div className="transition-all group-hover:scale-125 group-hover:rotate-12">
                    <Icon
                      src="/svgs/message.svg"
                      className="text-muted-foreground group-hover:text-primary size-6 cursor-pointer transition-colors"
                    />
                  </div>
                </OpenModal>
              </div>
            );
          })
        ) : (
          <div className="py-8 text-center flex flex-col items-center justify-center border-2 border-dashed border-border rounded-xl">
            <Icon src="/svgs/notification.svg" className="size-12 opacity-20 mb-2" />
            <p className="text-muted-foreground text-sm font-medium">
              {!isConnected
                ? connectionStatus
                : searchQuery.trim()
                  ? "No friends found matching your search"
                  : "No active friends"}
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
