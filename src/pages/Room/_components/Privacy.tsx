import Icon from "@/components/Icon";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Link, useSearchParams } from "react-router";
import MessagingForm from "./MessagingForm";
import ProfileForm from "./ProfileForm";

export default function Privacy() {
  const [searchParams, setSearchParams] = useSearchParams();
  const tab = searchParams.get("PrivacyTab") || "messaging";
  const popover = searchParams.get("popover");

  const handleOpenChange = (open: boolean) => {
    if (!open) {
      // Close the popover by removing the query parameter
      searchParams.delete("popover");
      setSearchParams(searchParams);
    }
  };

  return (
    <Popover open={popover === "privacy"} modal onOpenChange={handleOpenChange}>
      <PopoverTrigger asChild>
        <Link to="?popover=privacy">
          <Button variant="link" size="icon" className="text-accent-foreground">
            <Icon src="/icons/privacy.svg" className="size-6" />
          </Button>
        </Link>
      </PopoverTrigger>
      <PopoverContent className="w-[300px] sm:w-[500px] bg-card">
        <div>
          <h2 className="mb-6 text-lg font-semibold">
            <Icon
              src="/icons/privacy.svg"
              className="mr-2 inline-block size-6"
            />
            <span>Privacy</span>
          </h2>
          <Link to=".">
            <Button
              variant="ghost"
              size="icon"
              className="text-accent-foreground absolute top-3 right-3 bg-transparent hover:bg-transparent"
            >
              <Icon src="/icons/close.svg" className="size-5" />
            </Button>
          </Link>
        </div>

        <Tabs defaultValue="messaging" value={tab} className="w-full space-y-6">
          <TabsList className="w-full bg-transparent">
            <div className="bg-primary/20 flex w-full gap-1 rounded-md p-1">
              <TabsTrigger
                value="messaging"
                className="bg-border data-[state=active]:bg-primary dark:data-[state=active]:bg-input w-full flex-1 p-2 data-[state=active]:text-white dark:data-[state=inactive]:bg-[#7178a0]/20"
              >
                <Link
                  to="?popover=privacy&PrivacyTab=messaging"
                  className="w-full"
                >
                  Messaging
                </Link>
              </TabsTrigger>
              <TabsTrigger
                value="profile"
                className="bg-border data-[state=active]:bg-primary dark:data-[state=active]:bg-input w-full flex-1 p-2 data-[state=active]:text-white dark:data-[state=inactive]:bg-[#7178a0]/20"
              >
                <Link
                  to="?popover=privacy&PrivacyTab=profile"
                  className="w-full"
                >
                  Profile
                </Link>
              </TabsTrigger>
            </div>
          </TabsList>
          <TabsContent value="messaging">
            <MessagingForm />
          </TabsContent>
          <TabsContent value="profile">
            <ProfileForm />
          </TabsContent>
        </Tabs>
      </PopoverContent>
    </Popover>
  );
}
