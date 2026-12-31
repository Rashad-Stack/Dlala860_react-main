import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useGetTopPerformersQuery } from "@/store/api/topPerformers.api";
import { Skeleton } from "@/components/ui/skeleton";

export default function LeaderboardReportCards() {
  const { data, isLoading, isError } = useGetTopPerformersQuery();

  // Loading state
  if (isLoading) {
    return (
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {[...Array(3)].map((_, index) => (
          <Card key={index} className="border-none rounded-md">
            <CardHeader>
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-2.5">
                  <Skeleton className="h-11 w-11 rounded-md" />
                  <Skeleton className="h-5 w-32" />
                </div>
                <div className="flex items-baseline gap-2">
                  <Skeleton className="h-9 w-12" />
                  <Skeleton className="h-5 w-16" />
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2">
                <Skeleton className="h-10 w-10 rounded-full" />
                <Skeleton className="h-6 w-24" />
              </div>
            </CardContent>
          </Card>
        ))}
      </section>
    );
  }

  if (isError || !data) return null;

  const { thisWeekTop, mostConsistent, risingStar } = data.topPerformers;

  // Check if any of the performers are null
  if (!thisWeekTop || !mostConsistent || !risingStar) {
    return null;
  }

  const reportData = [
    {
      title: "This Week's Top",
      value: thisWeekTop?.value || 0,
      unit: thisWeekTop?.unit || "hrs",
      userImg: thisWeekTop?.user?.avatarUrl || "/default-avatar.png",
      userName: thisWeekTop?.user?.name || "No data",
      icon: "/icons/trophy.svg",
    },
    {
      title: "Most Consistent",
      value: mostConsistent?.value || 0,
      unit: mostConsistent?.unit || "days",
      userImg: mostConsistent?.user?.avatarUrl || "/default-avatar.png",
      userName: mostConsistent?.user?.name || "No data",
      icon: "/icons/fire.svg",
    },
    {
      title: "Rising Star",
      value: risingStar?.value || 0,
      unit: risingStar?.unit || "%",
      userImg: risingStar?.user?.avatarUrl || "/default-avatar.png",
      userName: risingStar?.user?.name || "No data",
      icon: "/icons/star-effect.svg",
    },
  ];

  return (
    <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {reportData.map((report, index) => (
        <Card key={index} className="border-none rounded-md">
          <CardHeader>
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-2.5">
                <CardDescription className="bg-card-background p-2.5 rounded-md">
                  <img
                    src={report.icon}
                    alt={report.title}
                    className="w-6 h-6"
                  />
                </CardDescription>
                <div>
                  <span className="text-base font-semibold">
                    {report.title}
                  </span>
                </div>
              </div>

              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-bold">
                  {report.value}
                </span>
                <CardTitle className="text-base font-bold">
                  {report.unit}
                </CardTitle>
              </div>
            </div>
          </CardHeader>

          <CardContent>
            <div className="flex items-center gap-2">
              <img
                src={report.userImg}
                alt={report.userName}
                className="w-10 h-10 rounded-full"
              />
              <span className="text-xl font-normal">
                {report.userName}
              </span>
            </div>
          </CardContent>
        </Card>
      ))}
    </section>
  );
}
