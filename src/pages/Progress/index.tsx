import AchievementsAndGraphs from "./_components/AchievementsAndGraps";
import ProgressReportCards from "./_components/ProgressReportCards";
import StudySessionsAndGraphs from "./_components/StudySessionsAndGraphs";


export default function Progress() {
  return (
    <main className="container mx-auto max-lg:px-2 space-y-4">
      <h1 className="text-2xl md:text-3xl font-bold mb-7">Progress</h1>
      <ProgressReportCards />
      <AchievementsAndGraphs />
      <StudySessionsAndGraphs />
    </main>
  )
}
