import { ScrollArea } from "@/components/ui/scroll-area";
import { useAchievementsQuery } from "@/store/api/progress.api";

export default function AllAchievements() {
  const { data: achievements = [] } = useAchievementsQuery();

  return (
    <ScrollArea className="h-[70vh] w-full p-4">
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {achievements.slice(0, 8).map((achievement) => (
          <div
            key={achievement.id}
            className="bg-card-background flex flex-col items-center justify-center space-y-1.5 rounded-xl border p-2"
          >
            <img src={achievement.icon} alt={achievement.title} />
            <p className="text-center text-sm font-semibold">
              {achievement.title}
            </p>
          </div>
        ))}
      </div>
    </ScrollArea>
  );
}
