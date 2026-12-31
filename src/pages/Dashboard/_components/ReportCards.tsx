import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useGetReportsCardsQuery } from "@/store/api/auth.api";
import { Skeleton } from "@/components/ui/skeleton";

export default function ReportCards() {
  const { data: reportCardsData, isLoading, isError } = useGetReportsCardsQuery();

  const stats = reportCardsData?.data;

  console.log("stats", stats)


  // Loading state
  if (isLoading) {
    return (
      <section>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          {[...Array(4)].map((_, index) => (
            <Card key={index} className="rounded-md border-none">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <Skeleton className="h-11 w-11 rounded-md" />
                  <Skeleton className="h-6 w-20" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-right">
                  <Skeleton className="ml-auto h-10 w-32" />
                  <Skeleton className="ml-auto h-6 w-40" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    );
  }

  // Error state or no data
  if (isError || !stats) {
    return (
      <section>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          {[...Array(4)].map((_, index) => (
            <Card key={index} className="rounded-md border-none">
              <CardContent className="flex items-center justify-center p-6">
                <p className="text-muted-foreground text-sm">No data available</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
        {/* Today Card */}
        <Card className="rounded-md border-none">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardDescription className="bg-card-background rounded-md p-2.5">
                <img
                  src="/svgs/report-clock.svg"
                  alt="Today"
                  className="h-6 w-6"
                />
              </CardDescription>
              <CardTitle className="text-right">Today</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-2 text-right">
              <div className="flex items-baseline justify-end gap-2">
                <span className="text-base font-bold">
                  <span className="text-3xl font-bold">
                    {stats.today.hours}
                  </span>{" "}
                  hrs
                </span>
                {stats.today.minutes > 0 && (
                  <span className="text-base font-bold">
                    <span className="text-3xl font-bold">
                      {stats.today.minutes}
                    </span>{" "}
                    min
                  </span>
                )}
              </div>
              <p className="text-xl font-normal">
                {stats.today.comparisonText}
              </p>
            </div>
          </CardContent>
        </Card>

        {/* This Week Card */}
        <Card className="rounded-md border-none">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardDescription className="bg-card-background rounded-md p-2.5">
                <img
                  src="/svgs/calender.svg"
                  alt="This Week"
                  className="h-6 w-6"
                />
              </CardDescription>
              <CardTitle className="text-right">This Week</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-2 text-right">
              <div>
                <span className="text-base font-bold">
                  <span className="text-3xl font-bold">
                    {stats.thisWeek.hours}
                  </span>{" "}
                  hrs
                </span>
              </div>
              <p className="text-xl font-normal">
                {stats.thisWeek.comparisonText}
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Session Card */}
        <Card className="rounded-md border-none">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardDescription className="bg-card-background rounded-md p-2.5">
                <img
                  src="/svgs/time-counter.svg"
                  alt="Session"
                  className="h-6 w-6"
                />
              </CardDescription>
              <CardTitle className="text-right">Session</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-2 text-right">
              <div>
                <span className="text-3xl font-bold">
                  {stats.session.count}
                </span>
              </div>
              <p className="text-xl font-normal">{stats.session.text}</p>
            </div>
          </CardContent>
        </Card>

        {/* Rank Card */}
        <Card className="rounded-md border-none">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardDescription className="bg-card-background rounded-md p-2.5">
                <img src="/svgs/rank.svg" alt="Rank" className="h-6 w-6" />
              </CardDescription>
              <CardTitle className="text-right">Rank</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-2 text-right">
              <div>
                <span className="text-3xl font-bold">
                  {stats.rank.position === 0
                    ? stats.rank.text
                    : `#${stats.rank.position}`}
                </span>
              </div>
              <p className="text-xl font-normal">{stats.rank.topPercentage}</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
