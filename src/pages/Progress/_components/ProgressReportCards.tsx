import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useGetProgressCardsQuery } from "@/store/api/progress.api";

// Static data matching API response structure
// const progressData = {
//   studyTime: {
//     total: 40,
//     today: 2.5,
//   },
//   streaks: {
//     current: 7,
//     longest: 15,
//   },
//   focusTimePercentage: 99,
//   tasks: {
//     completed: 18,
//     total: 20,
//     completionRate: 90,
//   },
// };

export default function ProgressReportCards() {
  const { data } = useGetProgressCardsQuery();

  const progressData = data?.progressCard;

  return (
    <section className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
      {/* Total Study Time Card */}
      <Card className="rounded-md border-none">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardDescription className="bg-card-background rounded-md p-2.5">
              <img
                src="/svgs/report-clock.svg"
                alt="Study Time"
                className="h-6 w-6"
              />
            </CardDescription>
            <div className="flex items-center gap-2">
              <span>Today</span>
              <CardTitle className="text-right">
                {((progressData?.studyTime?.today || 0) / 60).toFixed(2)} hrs
              </CardTitle>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <div>
              <span className="mr-2 text-base font-bold">
                <span className="text-3xl font-bold">
                  {((progressData?.studyTime.total || 0) / 60).toFixed(2)}
                </span>
              </span>
              <span className="text-base font-bold">hrs</span>
            </div>
            <p className="text-xl font-normal">Total Study Time</p>
          </div>
        </CardContent>
      </Card>

      {/* Current Streak Card */}
      <Card className="rounded-md border-none">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardDescription className="bg-card-background rounded-md p-2.5">
              <img src="/icons/fire.svg" alt="Streak" className="h-6 w-6" />
            </CardDescription>
            <div className="flex items-center gap-2">
              <span>Longest Streak</span>
              <CardTitle className="text-right">
                {progressData?.streaks.longest} Days
              </CardTitle>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <div>
              <span className="mr-2 text-base font-bold">
                <span className="text-3xl font-bold">
                  {progressData?.streaks.current}
                </span>
              </span>
              <span className="text-base font-bold">Days</span>
            </div>
            <p className="text-xl font-normal">Current Streak</p>
          </div>
        </CardContent>
      </Card>

      {/* Focus Time Card */}
      <Card className="rounded-md border-none">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardDescription className="bg-card-background rounded-md p-2.5">
              <img
                src="/svgs/time-counter.svg"
                alt="Focus Time"
                className="h-6 w-6"
              />
            </CardDescription>
            <div className="flex items-center gap-2">
              <span>Focus Time</span>
              <CardTitle className="text-right">
                {progressData?.focusTimePercentage}%
              </CardTitle>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <div>
              <span className="mr-2 text-base font-bold">
                <span className="text-3xl font-bold">24</span>
              </span>
              <span className="text-base font-bold">Today</span>
            </div>
            <p className="text-xl font-normal">Pomodoro Session</p>
          </div>
        </CardContent>
      </Card>

      {/* Tasks Completed Card */}
      <Card className="rounded-md border-none">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardDescription className="bg-card-background rounded-md p-2.5">
              <img
                src="/icons/green-check.svg"
                alt="Tasks"
                className="h-6 w-6"
              />
            </CardDescription>
            <div className="flex items-center gap-2">
              <span>Complete Rate</span>
              <CardTitle className="text-right">
                {progressData?.tasks.completionRate}%
              </CardTitle>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <div>
              <span className="mr-2 text-base font-bold">
                <span className="text-3xl font-bold">
                  {progressData?.tasks.completed}/{progressData?.tasks.total}
                </span>
              </span>
              <span className="text-base font-bold">Tasks</span>
            </div>
            <p className="text-xl font-normal">Tasks Completed</p>
          </div>
        </CardContent>
      </Card>
    </section>
  );
}
