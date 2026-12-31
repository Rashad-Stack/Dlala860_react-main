import { Tabs, TabsContent } from "@/components/ui/tabs";
import { useSearchParams } from "react-router";
import GoalTab from "../../_components/GoalTab";
import TaskTab from "../../_components/TaskTab";
import FocusTime from "./FocusTime";
import SessionInformation from "./SessionInformation";

export default function Focus() {
  const [searchParams] = useSearchParams();
  const tab = searchParams.get("activityTab") || "goals";
  return (
    <section>
      <div className="container mx-auto pb-8 max-lg:px-4">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          <div className="bg-card mt-4 rounded-lg p-5">
            <SessionInformation />
          </div>
          <div className="col-start-2 col-end-4 mt-4 grid place-content-center">
            <FocusTime />
          </div>
          <Tabs
            value={tab}
            className="bg-card col-start-4 mt-5 rounded-md px-6 py-4"
          >
            <TabsContent value="goals">
              <GoalTab />
            </TabsContent>
            <TabsContent value="tasks">
              <TaskTab />
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </section>
  );
}
