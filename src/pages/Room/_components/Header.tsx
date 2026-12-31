import Icon from "@/components/Icon";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useGetMeQuery } from "@/store/api/auth.api";
import { useCallStateHooks } from "@stream-io/video-react-sdk";
import { useSearchParams } from "react-router";
import Camera from "./Camera";
import Microphone from "./Microphone";
import Privacy from "./Privacy";
import Settings from "./Settings";

export default function Header() {
  const [searchParams, setSearchParams] = useSearchParams();
  const tab = searchParams.get("activityTab");

  const { data: user } = useGetMeQuery();

  const { useRemoteParticipants, useLocalParticipant } = useCallStateHooks();
  const remoteParticipants = useRemoteParticipants();
  const localParticipant = useLocalParticipant();

  const handleSetTab = (value: string) => {
    if (tab?.includes(value)) {
      searchParams.delete("activityTab");
    } else {
      searchParams.set("activityTab", value);
    }
    setSearchParams(searchParams);
  };

  return (
    <div className="container mx-auto grid gap-6 max-lg:px-2 sm:grid-cols-4">
      <div className="bg-primary text-accent-foreground col-span-3 flex w-fit items-center justify-center rounded-xl">
        <Button
          variant="link"
          size="icon"
          className="text-accent-foreground bg-transparent hover:bg-transparent"
        >
          <Avatar className="size-6">
            <AvatarImage src={user?.avatarUrl} className="object-cover" />
            <AvatarFallback className="uppercase">
              {user?.name.slice(0, 2)}
            </AvatarFallback>
          </Avatar>
        </Button>
        <Camera />
        <Microphone />
        <Privacy />
        <Settings />
      </div>

      <div className="flex items-center gap-4 max-lg:hidden">
        <Tabs value={tab || ""} className="w-full">
          <TabsList className="w-full gap-2 bg-transparent">
            <TabsTrigger
              value="goals"
              className="bg-primary !text-primary-foreground h-10 space-x-1 rounded-lg text-xl font-medium data-[state=active]:!bg-[#4CB1FF]"
              onClick={() => handleSetTab("goals")}
            >
              <Icon src="/icons/add.svg" className="size-5" />
              <span>Goals</span>
            </TabsTrigger>

            <TabsTrigger
              value="tasks"
              className="bg-primary !text-primary-foreground h-10 space-x-1 rounded-lg text-xl font-medium data-[state=active]:!bg-[#4CB1FF]"
              onClick={() => handleSetTab("tasks")}
            >
              <Icon src="/icons/add.svg" className="size-5" />
              <span>Task</span>
            </TabsTrigger>

            <TabsTrigger
              value="activity"
              className="bg-primary !text-primary-foreground h-10 space-x-1 rounded-lg text-xl font-medium data-[state=active]:!bg-[#4CB1FF]"
              onClick={() => handleSetTab("activity")}
            >
              <Icon src="/icons/people.svg" className="size-5" />
              <span>{[localParticipant, ...remoteParticipants].length}</span>
            </TabsTrigger>
          </TabsList>
        </Tabs>
      </div>
    </div>
  );
}
