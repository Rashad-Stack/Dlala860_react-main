import LoadingAnimation from "@/components/Shared/LoadingAnimation";
import type { LeaderboardPeriod } from "@/store/api/topPerformers.api";
import { useGetLeaderboardByPeriodQuery } from "@/store/api/topPerformers.api";

interface TopStudentsProps {
  period: LeaderboardPeriod;
}

export default function TopStudents({ period }: TopStudentsProps) {
  const { data, isLoading, isError } = useGetLeaderboardByPeriodQuery(period);
  if (isLoading) return <LoadingAnimation />;
  if (isError || !data) return null;

  const students = data.topStudents.rankings;

  const participants = students.map((item) => ({
    id: item.user.id,
    name: item.user.name,
    avatar: item.user.avatarUrl,
    rank: item.rank,
    streak: "Streak",
    streakDays: `${item.streak.length} ${item.streak.unit}`,
    streakImg: "/icons/fire.svg",
    study: "Study",
    studyHours: `${item.study.hours} hrs`,
    studyImg: "/icons/study-icon.svg",
    rankImg: "/icons/rank-trophy.svg",
  }));

  return (
    <section>
      <div className="grid grid-cols-1 gap-5 md:grid-cols-7">
        <div className="space-y-4 md:col-span-2">
          {participants.slice(0, 3).map((participant) => (
            <div
              key={participant.id}
              className="dark:bg-input flex justify-between gap-2 rounded-md bg-[#F0F0F0] p-2.5"
            >
              <div>
                <div className="flex w-fit items-center gap-1 rounded-md bg-[#F3E4B6] p-1.5">
                  <img
                    src={participant.rankImg}
                    alt="Rank icon"
                    className="h-7.5 w-7.5"
                  />
                  <div
                    className={`flex items-stretch font-bold ${participant.rank === 1 ? "text-[#EC3A48]" : participant.rank === 2 ? "text-[#F28F02]" : "text-[#FE6A08]"}`}
                  >
                    <span className="text-2xl">{participant.rank}</span>
                    <span>
                      {participant.rank === 1
                        ? "st"
                        : participant.rank === 2
                          ? "nd"
                          : "rd"}
                    </span>
                  </div>
                </div>
                <div className="mt-4">
                  <img
                    src={participant.avatar}
                    alt="user avatar"
                    className="mb-1.5 h-9 w-9 overflow-hidden rounded-full border-2 border-[#EC3A48] object-cover"
                  />
                  <span className="text-[22px] font-semibold">
                    {participant.name}
                  </span>
                </div>
              </div>
              <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between gap-1.5">
                  <div className="flex flex-col">
                    <span className="text-xs font-normal">
                      {participant.streak}
                    </span>
                    <span className="text-xs font-semibold">
                      {participant.streakDays}
                    </span>
                  </div>
                  <img
                    src={participant.streakImg}
                    alt="Streak icon"
                    className="h-7 w-7"
                  />
                </div>
                <div className="flex items-center justify-between gap-1.5">
                  <div className="flex flex-col">
                    <span className="text-xs font-normal">
                      {participant.study}
                    </span>
                    <span className="text-xs font-semibold">
                      {participant.studyHours}
                    </span>
                  </div>
                  <img
                    src={participant.studyImg}
                    alt="Study icon"
                    className="h-7 w-7"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="space-y-3 md:col-span-5">
          {participants.length > 3 ? (
            participants.slice(3, 11).map((participant) => (
              <div
                key={participant.id}
                className="dark:bg-input flex gap-3 rounded-md bg-[#F4F5F7] px-5 py-[13.5px]"
              >
                <span className="w-20 text-[24px] font-bold">
                  {participant.rank}
                </span>
                <div className="grid w-full md:grid-cols-5">
                  <div className="flex items-center md:col-span-3">
                    <img
                      src={participant.avatar}
                      alt="User avatar"
                      className="h-9 w-9 overflow-hidden rounded-full object-cover"
                    />
                    <span className="ml-3 text-lg font-semibold">
                      {participant.name}
                    </span>
                  </div>
                  <div className="mt-4 flex justify-between md:col-span-2 md:mt-0">
                    <div className="flex items-center gap-1.5 md:col-span-1">
                      <div className="flex flex-col">
                        <span className="text-xs font-normal">
                          {participant.streak}
                        </span>
                        <span className="text-xs font-semibold">
                          {participant.streakDays}
                        </span>
                      </div>
                      <img
                        src={participant.streakImg}
                        alt="Streak icon"
                        className="h-7 w-7"
                      />
                    </div>
                    <div className="flex items-center gap-1.5 md:col-span-1">
                      <div className="flex flex-col">
                        <span className="text-xs font-normal">
                          {participant.study}
                        </span>
                        <span className="text-xs font-semibold">
                          {participant.studyHours}
                        </span>
                      </div>
                      <img
                        src={participant.studyImg}
                        alt="Study icon"
                        className="h-7 w-7"
                      />
                    </div>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="flex h-full items-center justify-center rounded-md bg-[#e2e2e2] py-10">
              <span className="text-muted-foreground text-sm font-normal">
                No additional students to display yet.
              </span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

// const participants: Participant[] = Array.from({ length: 11 }).map(
//   (_, index) => ({
//     id: index + 1,
//     name: faker.person.fullName(),
//     avatar: faker.image.avatar(),
//     rank: index + 1,
//     streak: "Streak",
//     streakDays: "25 day",
//     streakImg: "/icons/fire.svg",
//     study: "Study",
//     studyHours: "40 hrs",
//     studyImg: "/icons/study-icon.svg",
//     rankImg: "/icons/rank-trophy.svg",
//   }),
// );
