import Icon from "@/components/Icon";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useSearchParams } from "react-router";
import Privacy from "../../_components/Privacy";
import Settings from "../../_components/Settings";

export default function Header() {
  const [searchParams, setSearchParams] = useSearchParams();
  const tab = searchParams.get("activityTab") || "goals";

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
            <AvatarImage src="https://github.com/shadcn.png" />
            <AvatarFallback>CN</AvatarFallback>
          </Avatar>
        </Button>
        <Privacy />
        <Settings />
      </div>

      <div className="flex items-center gap-4 max-lg:hidden">
        <Tabs value={tab || ""} className="w-full">
          <TabsList className="w-full gap-2 bg-transparent">
            <TabsTrigger
              value="goals"
              className="bg-primary !text-primary-foreground h-10 space-x-1 rounded-lg text-xl font-medium data-[state=active]:!bg-[#4CB1FF] "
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
          </TabsList>
        </Tabs>
      </div>
    </div>
  );
}
