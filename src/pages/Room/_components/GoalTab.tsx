import { ScrollArea } from "@/components/ui/scroll-area";
import { useGoalsQuery } from "@/store/api/room.api";
import { useParams } from "react-router";
import AddGoalForm from "./AddGoalForm";
import GoalCard from "./GoalCard";

export default function GoalTab() {
  const { id } = useParams<{ id: string }>();
  const { data: goals } = useGoalsQuery({ roomId: id! });

  // console.log("🚀 ~ GoalTab.tsx:11 ~ GoalTab ~ goals:", goals);

  return (
    <div className="space-y-4">
      <h1 className="text-xl font-semibold">Goals</h1>
      <ScrollArea className="h-[500px] w-full">
        <AddGoalForm />
        <h1 className="my-4 text-xl font-light">Today</h1>
        <div className="space-y-4">
          {goals &&
            goals.length > 0 &&
            goals.map((goal) => <GoalCard key={goal.id} goal={goal} />)}
        </div>
      </ScrollArea>
    </div>
  );
}
