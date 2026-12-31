import ProgressWeeksGraphs from "./ProgressWeeksGraphs";
import RecentStudySessions from "./RecentStudySessions";

export default function StudySessionsAndGraphs() {
  return (
    <section className="grid grid-cols-1 gap-4 md:grid-cols-2">
      <RecentStudySessions />
      <ProgressWeeksGraphs />
    </section>
  );
}
