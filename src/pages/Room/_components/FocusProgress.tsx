import { CircleProgress } from "@/components/ui/circle-progress";
import { useAppDispatch, useAppSelector } from "../../../store/hooks";
import { completeSession, setBreakTime, setFocusTime, tick } from "../../../store/slices/focus.slice";
import type { RootState } from "../../../store";
import { convertSecondsToTime } from "@/utils/timeConverter";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Minus, Plus } from "lucide-react";
import { cn } from "@/lib/utils";

export default function FocusProgress() {
  const dispatch = useAppDispatch();
  const { timeLeft, focusTime, breakTime, isActive, isBreak, adjustingType } = useAppSelector((state: RootState) => state.focus);

  const maxTime = (isBreak ? breakTime : focusTime) * 60;

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        dispatch(tick());
      }, 1000);
    } else if (isActive && timeLeft === 0) {
      dispatch(completeSession());
    }
    return () => clearInterval(interval);
  }, [isActive, timeLeft, dispatch]);

  const handleAdjust = (increment: boolean) => {
    if (adjustingType === "focus") {
      dispatch(setFocusTime(focusTime + (increment ? 1 : -1)));
    } else if (adjustingType === "break") {
      dispatch(setBreakTime(breakTime + (increment ? 1 : -1)));
    }
  };

  const getThemeColor = () => {
    if (adjustingType === "focus") return "stroke-chart-2";
    if (adjustingType === "break") return "stroke-chart-4";
    if (isBreak) return "stroke-chart-4";
    return "stroke-chart-2";
  };

  return (
    <div className="relative flex items-center justify-center">
      <CircleProgress
        value={adjustingType ? 100 : timeLeft}
        maxValue={adjustingType ? 100 : maxTime}
        size={240}
        strokeWidth={6}
        className="transition-all duration-500"
        counterClockwise={false}
        getColor={(percentage) => {
          if (adjustingType) return getThemeColor();
          if (isBreak) return "stroke-chart-4";
          if (percentage > 0.66) return "stroke-chart-2";
          if (percentage > 0.33) return "stroke-amber-500";
          return "stroke-destructive";
        }}
      />

      <div className="absolute inset-0 flex flex-col items-center justify-center gap-1">
        {adjustingType ? (
          <div className="flex flex-col items-center animate-in fade-in zoom-in duration-300">
            <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-1">
              Adjust {adjustingType}
            </span>
            <div className="flex items-center gap-6">
              <Button
                variant="outline"
                size="icon"
                className="size-10 rounded-full border-2 hover:bg-muted active:scale-90"
                onClick={() => handleAdjust(false)}
              >
                <Minus className="size-5" />
              </Button>
              <div className="flex flex-col items-center">
                <span className="text-5xl font-black tabular-nums tracking-tighter">
                  {adjustingType === "focus" ? focusTime : breakTime}
                </span>
                <span className="text-[10px] font-bold uppercase opacity-60">Minutes</span>
              </div>
              <Button
                variant="outline"
                size="icon"
                className="size-10 rounded-full border-2 hover:bg-muted active:scale-90"
                onClick={() => handleAdjust(true)}
              >
                <Plus className="size-5" />
              </Button>
            </div>
          </div>
        ) : (
          <>
            <span className="text-5xl font-black tracking-tighter tabular-nums drop-shadow-sm">
              {convertSecondsToTime(timeLeft)}
            </span>
            <div className="flex items-center gap-1.5 mt-1">
              <div className={cn("size-2 rounded-full", isBreak ? "bg-chart-4" : "bg-chart-2", isActive && "animate-pulse")} />
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground">
                {isBreak ? "Break" : "Focus"}
              </span>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
