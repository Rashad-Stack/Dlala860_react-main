import Icon from "@/components/Icon";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Link, useSearchParams } from "react-router";
import AudioForm from "./AudioForm";
import VideoForm from "./VideoForm";

export default function Settings() {
  const [searchParams, setSearchParams] = useSearchParams();
  const popover = searchParams.get("popover");
  const tab = searchParams.get("SettingsTab") || "video";

  const handleOpenChange = (open: boolean) => {
    if (!open) {
      // Close the popover by removing the query parameter
      searchParams.delete("popover");
      setSearchParams(searchParams);
    }
  };

  return (
    <Popover
      open={popover === "settings"}
      modal
      onOpenChange={handleOpenChange}
    >
      <PopoverTrigger asChild>
        <Link to="?popover=settings">
          <Button
            variant="link"
            size="icon"
            className="text-accent-foreground bg-transparent hover:bg-transparent"
          >
            <Icon src="/icons/settings.svg" className="size-6" />
          </Button>
        </Link>
      </PopoverTrigger>
      <PopoverContent className="w-[300px] sm:w-[500px] bg-card">
        <div>
          <h2 className="mb-6 text-lg font-semibold">
            <Icon
              src="/icons/settings.svg"
              className="mr-2 inline-block size-6"
            />
            <span>Settings</span>
          </h2>
          <Link to="." className="text-accent-foreground">
            <Button
              variant="ghost"
              size="icon"
              className="text-accent-foreground absolute top-3 right-3 bg-transparent hover:bg-transparent"
            >
              <Icon src="/icons/close.svg" className="size-6" />
            </Button>
          </Link>
        </div>

        <Tabs defaultValue="video" value={tab} className="w-full space-y-6">
          <TabsList className="w-full bg-transparent">
            <div className="bg-primary/20 flex w-full gap-1 rounded-md p-1">
              <TabsTrigger
                value="video"
                className="bg-border data-[state=active]:bg-primary dark:data-[state=active]:bg-input w-full flex-1 p-2 data-[state=active]:text-white dark:data-[state=inactive]:bg-[#7178a0]/20"
              >
                <Link
                  to="?popover=settings&SettingsTab=video"
                  className="w-full"
                >
                  Video
                </Link>
              </TabsTrigger>
              <TabsTrigger
                value="audio"
                className="bg-border data-[state=active]:bg-primary dark:data-[state=active]:bg-input w-full flex-1 p-2 data-[state=active]:text-white dark:data-[state=inactive]:bg-[#7178a0]/20"
              >
                <Link
                  to="?popover=settings&SettingsTab=audio"
                  className="w-full"
                >
                  Audio
                </Link>
              </TabsTrigger>
            </div>
          </TabsList>
          <TabsContent value="video">
            <VideoForm />
          </TabsContent>
          <TabsContent value="audio">
            <AudioForm />
          </TabsContent>
        </Tabs>
      </PopoverContent>
    </Popover>
  );
}
