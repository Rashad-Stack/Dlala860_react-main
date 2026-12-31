import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Link, useSearchParams } from "react-router";
import CreatorRoom from "./CreatorRoom";
import Featured from "./Featured";
import MyRooms from "./MyRooms";

export default function Rooms() {
  const [searchParams] = useSearchParams();
  const tab = searchParams.get("tab") || "featured";
  const subTab = searchParams.get("subTab") || "all";

  return (
    <section>
      <div className="container mx-auto max-lg:px-2">
        <Tabs value={tab} defaultValue={"creator-room"} className="space-y-6">
          <TabsContent value="featured">
            <Featured />
          </TabsContent>
          <TabsContent value="creator-room" className="space-y-6">
            <Tabs
              defaultValue={"all"}
              value={subTab}
              className="-mt-6 space-y-6"
            >
              <TabsList className="mt-5 gap-4 bg-transparent max-sm:w-full md:mt-0">
                <TabsTrigger
                  value="all"
                  className="bg-border data-[state=active]:!bg-primary rounded-full px-4 font-normal data-[state=active]:text-white dark:data-[state=inactive]:bg-[#7178a0]/20"
                  asChild
                >
                  <Link to="?tab=creator-room&subTab=all">
                    <span>All</span>
                  </Link>
                </TabsTrigger>
                <TabsTrigger
                  value="my-room"
                  className="bg-border data-[state=active]:!bg-primary rounded-full px-4 font-normal data-[state=active]:text-white dark:data-[state=inactive]:bg-[#7178a0]/20"
                  asChild
                >
                  <Link to="?tab=creator-room&subTab=my-room">
                    <span>My Room</span>
                  </Link>
                </TabsTrigger>
              </TabsList>
              <TabsContent value="all">
                <CreatorRoom />
              </TabsContent>
              <TabsContent value="my-room">
                <MyRooms />
              </TabsContent>
            </Tabs>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
}
