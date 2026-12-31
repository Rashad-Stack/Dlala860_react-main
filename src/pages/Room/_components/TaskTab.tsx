import { ScrollArea } from "@/components/ui/scroll-area";
import { useTasksQuery } from "@/store/api/room.api";
import { useParams } from "react-router";
import AddTaskForm from "./AddTaskForm";
import Task from "./Task";

export default function TaskTab() {
  const { id } = useParams<{ id: string }>();

  const { data: tasks } = useTasksQuery({ roomId: id! }); // Replace with actual room ID

  return (
    <div className="space-y-4">
      <h1 className="text-xl font-semibold">Tasks</h1>
      <AddTaskForm />

      <div className="space-y-4">
        <h1 className="font-light">Today</h1>

        <ScrollArea className="h-[400px] w-full">
          <div className="space-y-4">
            {tasks && tasks.length > 0
              ? tasks.map((task) => <Task key={task.id} task={task} />)
              : null}
          </div>
        </ScrollArea>
      </div>
    </div>
  );
}
