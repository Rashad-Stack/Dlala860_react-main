import Icon from "@/components/Icon";
import OpenModal from "@/components/Modal/OpenModal";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useGetMeQuery } from "@/store/api/auth.api";
import { Link, useSearchParams } from "react-router";
import JoinRoomForm from "./JoinRoomForm";

export default function Header() {
  const [searchParams] = useSearchParams();
  const tab = searchParams.get("tab") || "featured";

  const { data: user } = useGetMeQuery();

  return (
    <section>
      <div className="container mx-auto space-y-4 max-lg:px-2">
        <h2 className="text-[32px] font-bold">Rooms</h2>
        <div className="flex flex-col items-center justify-between md:flex-row">
          <Tabs defaultValue={"creator-room"} value={tab}>
            <TabsList className="bg-primary/20 dark:bg-dashboard-navbar-background mb-4 flex h-12 max-w-max gap-2 rounded-md p-1">
              <TabsTrigger
                value="featured"
                className="bg-border data-[state=active]:bg-primary dark:data-[state=active]:bg-input p-4 data-[state=active]:text-white dark:data-[state=inactive]:bg-[#7178a0]"
                asChild
              >
                <Link to="?tab=featured">
                  <Icon src="/icons/people.svg" />
                  <span>Featured</span>
                </Link>
              </TabsTrigger>

              <TabsTrigger
                value="creator-room"
                className="bg-border data-[state=active]:bg-primary dark:data-[state=active]:bg-input p-4 data-[state=active]:text-white dark:data-[state=inactive]:bg-[#7178a0]"
                asChild
              >
                <Link to="?tab=creator-room">
                  <Icon src="/icons/creator.svg" />
                  <span>Creator Room</span>
                </Link>
              </TabsTrigger>
            </TabsList>
          </Tabs>
          <div className="flex items-center justify-center gap-4">
            {user?.role === "MODERATOR" && (
              <OpenModal query={[{ modalId: "modal", openId: "create-room" }]}>
                <Button className="dark:bg-[#008000]">
                  <Icon src="/icons/add.svg" />
                  <span>Create</span>
                </Button>
              </OpenModal>
            )}
            <JoinRoomForm />
          </div>
        </div>
      </div>
    </section>
  );
}
