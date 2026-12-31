import useModal from "@/components/Modal/useModal";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useAchievementsQuery } from "@/store/api/progress.api";

export default function Achievements() {
  const { open } = useModal();
  const { data: achievements = [] } = useAchievementsQuery();

  return (
    <Card className="rounded-md border-none p-6 py-0">
      <CardHeader className="p-0">
        <div className="flex items-center justify-between">
          <CardTitle className="mb-2 text-lg font-bold">Achievements</CardTitle>
          <Button
            variant="link"
            className="text-sm"
            onClick={() =>
              open([
                {
                  modalId: "modal",
                  openId: "achievements",
                },
              ])
            }
          >
            See all
          </Button>
        </div>
      </CardHeader>
      <CardContent>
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
      </CardContent>
    </Card>
  );
}
