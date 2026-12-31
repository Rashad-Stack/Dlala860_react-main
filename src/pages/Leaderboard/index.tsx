import LeaderboardReportCards from "./_components/LeaderboardReportCards";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Link, useSearchParams } from "react-router";
import TopStudents from "./_components/TopStudents";


export default function Leaderboard() {
  const [searchParams] = useSearchParams();
  const tab = searchParams.get("tab") || "this-week";
  const periodMap = {
    "this-week": "WEEKLY",
    "this-month": "MONTHLY",
    "all-time": "ALL_TIME",
  } as const;
  return (
    <main className="container mx-auto max-lg:px-2 space-y-6">
      <h1 className="text-2xl md:text-3xl font-bold mb-7">Leader board</h1>
      <LeaderboardReportCards />
      <div className="bg-card p-5 rounded-md min-h-[600px]">
        <div className="flex items-center gap-3 mb-5">
          <img src="/icons/orange-trophy.svg" alt="Description" />
          <h1 className="text-2xl font-semibold">Top Students</h1>
        </div>
        <div >
          <Tabs defaultValue={"this-week"} value={tab}>
            <div className="flex justify-center">
              <TabsList className="bg-primary/20 dark:bg-dashboard-navbar-background mb-4 flex h-12 gap-2 rounded-md p-1">
                <TabsTrigger
                  value="this-week"
                  className="bg-border data-[state=active]:bg-primary dark:data-[state=active]:bg-input md:px-24 data-[state=active]:text-white dark:data-[state=inactive]:bg-[#7178a0]"
                  asChild
                >
                  <Link to="?tab=this-week">
                    <span>This Week</span>
                  </Link>
                </TabsTrigger>
                <TabsTrigger
                  value="this-month"
                  className="bg-border data-[state=active]:bg-primary dark:data-[state=active]:bg-input md:px-24 data-[state=active]:text-white dark:data-[state=inactive]:bg-[#7178a0]"
                  asChild
                >
                  <Link to="?tab=this-month">
                    <span>This Month</span>
                  </Link>
                </TabsTrigger>
                <TabsTrigger
                  value="all-time"
                  className="bg-border data-[state=active]:bg-primary dark:data-[state=active]:bg-input md:px-24 data-[state=active]:text-white dark:data-[state=inactive]:bg-[#7178a0]"
                  asChild
                >
                  <Link to="?tab=all-time">
                    <span>All Time</span>
                  </Link>
                </TabsTrigger>
              </TabsList>
            </div>
            <TabsContent value="this-week">
              <TopStudents period={periodMap["this-week"]} />
            </TabsContent>
            <TabsContent value="this-month">
              <TopStudents period={periodMap["this-month"]} />
            </TabsContent>
            <TabsContent value="all-time">
              <TopStudents period={periodMap["all-time"]} />
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </main>
  )
}




