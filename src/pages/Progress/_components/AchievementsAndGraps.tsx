import Achievements from "./Achievements";
import RoomTypeDistribution from "./RoomTypeDistribution";
import StudyTimeDistribution from "./StudyTimeDistribution";

export default function AchievementsAndGraphs() {
  return (
    <section className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
      <Achievements />
      <RoomTypeDistribution />
      <StudyTimeDistribution />
    </section>
  );
}
