import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { calculateCompletionPercentage, cn } from "@/lib/utils";
import type { TRoomGoal } from "@/types";

export default function GoalCard({ goal }: { goal: TRoomGoal }) {
  return (
    <Card className="dark:bg-input gap-0 rounded-xl border-none bg-[#F4F5F7] shadow-none">
      <CardHeader>
        <CardTitle className="flex items-center justify-between text-lg font-semibold">
          <span className="line-clamp-1">{goal.title}</span>
          {/* <Popover>
            <PopoverTrigger>
              <Icon src="/icons/ellipse.svg" className="inline size-5" />
            </PopoverTrigger>
            <PopoverContent className="w-fit">Place</PopoverContent>
          </Popover> */}
        </CardTitle>
      </CardHeader>
      <CardContent className="mt-4">
        <div className="flex items-center justify-between text-sm font-medium text-gray-600">
          <span className="text-foreground text-2xl font-semibold">
            {calculateCompletionPercentage(1, goal.targetSessions)}%
          </span>
          <ul className="space-y-3">
            <li className="space-x-3">
              <span className="rounded-sm bg-[#DCFFF3] px-2 py-1 text-xs text-[#237307]">
                Topic
              </span>
              <span className="text-foreground font-normal">{goal.topic}</span>
            </li>
            <li className="space-x-3">
              <span className="rounded-sm bg-[#FFE6E6] px-2 py-1 text-xs text-[#FF0000]">
                Category
              </span>
              <span className="text-foreground font-normal">
                {goal.category}
              </span>
            </li>
          </ul>
        </div>
      </CardContent>
      <CardFooter className="mt-4 flex flex-col items-start gap-2 pt-0">
        <div className="h-2 w-full overflow-hidden rounded-full bg-[#9DA3C7]">
          <div
            className={cn(
              "h-2 border-r-4 border-white bg-[#74B7E9]",
              `w-[${calculateCompletionPercentage(1, goal.targetSessions)}%]`,
            )}
          />
        </div>
        <p>
          Completed Session: {1}/{goal.targetSessions}
        </p>
      </CardFooter>
    </Card>
  );
}
