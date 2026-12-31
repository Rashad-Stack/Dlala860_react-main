import { cn } from "@/lib/utils";
import { useGetMeQuery } from "@/store/api/auth.api";
import type { TRoomTask } from "@/types";
import CompleteTask from "./CompleteTask";
// import DeleteTask from "./DeleteTask";

export default function Task({ task }: { task: TRoomTask }) {
  const user = useGetMeQuery();

  const checked = task.completions.some(
    (completion) => completion.userId === user.data?.id,
  );

  return (
    <div className="bg-background flex w-full items-center justify-between gap-2 rounded-lg pl-4 py-1.5">
      <div className="flex flex-1 items-center gap-2">
        <CompleteTask checked={checked} taskId={task.id} />
        <span
          className={cn("text-muted-foreground", { "line-through": checked })}
        >
          {task.title}
        </span>
      </div>

      {/* <DeleteTask /> */}
    </div>
  );
}
