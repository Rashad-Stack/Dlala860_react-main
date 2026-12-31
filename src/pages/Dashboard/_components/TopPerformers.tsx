import { Avatar, AvatarImage } from "@/components/ui/avatar";
import { Skeleton } from "@/components/ui/skeleton";
import { useGetTopPerformersQuery } from "@/store/api/topPerformers.api";

export default function TopPerformers() {
  const { data, isLoading, isError } = useGetTopPerformersQuery();

  if (isLoading) {
    return (
      <section>
        <div className="flex justify-between items-center mb-4">
          <h1 className="text-xl font-semibold">Top Performers</h1>
        </div>
        {[...Array(5)].map((_, i) => (
          <div key={i} className="flex items-center mb-4 gap-3">
            <Skeleton className="h-6 w-6 rounded" />
            <div className="flex items-center gap-3 flex-1">
              <Skeleton className="h-10 w-10 rounded-full" />
              <div className="flex flex-col gap-2 flex-1">
                <Skeleton className="h-5 w-24" />
                <Skeleton className="h-3 w-40" />
              </div>
            </div>
          </div>
        ))}
      </section>
    );
  }

  if (isError || !data) {
    return (
      <section>
        <div className="flex justify-between items-center mb-4">
          <h1 className="text-xl font-semibold">Top Performers</h1>
        </div>
        <p className="text-destructive">Failed to load top students</p>
      </section>
    );
  }

  const students = data.topStudents.rankings;

  return (
    <section>
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-xl font-semibold">Top Performers</h1>
      </div>

      {students.length > 0 ? (
        students.map((item) => (
          <div
            key={item.user.id}
            className="flex items-center mb-4 gap-3 animate-in fade-in duration-500"
          >
            <span className="w-6 text-right text-lg font-normal">
              {item.rank}
            </span>

            <div className="flex items-center gap-3">
              <Avatar>
                <AvatarImage
                  src={item.user.avatarUrl}
                  alt={item.user.name}
                  className="w-10 h-10"
                />
              </Avatar>

              <div className="flex flex-col">
                <span className="text-lg font-normal">
                  {item.user.name}
                </span>
                <span className="text-sm text-muted-foreground">
                  {item.study.hours}h {item.study.minutes}m · {item.streak.length} {item.streak.unit} streak
                </span>
              </div>
            </div>
          </div>
        ))
      ) : (
        <p className="text-muted-foreground text-center py-4">No top students yet</p>
      )}
    </section>
  );
}
