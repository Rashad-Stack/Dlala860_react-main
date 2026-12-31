import Icon from "@/components/Icon";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { useState } from "react";
import FocusProgress from "./FocusProgress";
import { useAppDispatch, useAppSelector } from "../../../store/hooks";
import { pauseSession, setAdjustingType, startSession, stopSession } from "../../../store/slices/focus.slice";
import { RefreshCcw, Check } from "lucide-react";
import { convertSecondsToTime } from "@/utils/timeConverter";

export default function Focus() {
  const [isOpen, setIsOpen] = useState<boolean>(false);

  const dispatch = useAppDispatch();
  const { focusTime, breakTime, isActive, totalFocusSeconds, currentSessionSeconds, isBreak, adjustingType } = useAppSelector((state) => state.focus);

  const handleToggle = () => {
    if (isActive) {
      dispatch(pauseSession());
    } else {
      dispatch(startSession());
      dispatch(setAdjustingType(null));
    }
  };

  const handleReset = () => {
    dispatch(stopSession());
    dispatch(setAdjustingType(null));
  };

  const handleToggleAdjust = (type: "focus" | "break") => {
    if (isActive) return;
    dispatch(setAdjustingType(adjustingType === type ? null : type));
  };

  return (
    <Popover modal open={isOpen} onOpenChange={(open) => {
      setIsOpen(open);
      if (!open) dispatch(setAdjustingType(null));
    }}>
      <PopoverTrigger asChild>
        <Button
          className={cn("size-12 rounded-xl transition-all duration-300", {
            "bg-chart-2 shadow-lg shadow-chart-2/30": isOpen || isActive,
          })}
        >
          <Icon src="/icons/clock.svg" className={cn("size-8", isActive && "animate-pulse")} />
        </Button>
      </PopoverTrigger>
      <PopoverContent
        side="top"
        align="start"
        className="min-w-[320px] overflow-hidden rounded-3xl border-none p-0 shadow-2xl"
      >
        <div className="h-20 w-full p-6 bg-primary flex items-center justify-between">
          <div className="text-primary-foreground">
            <h1 className="text-xl font-bold leading-tight">Pomodoro</h1>
            <p className="text-[10px] uppercase tracking-[0.2em] font-medium opacity-80">Deep Focus Mode</p>
          </div>
          <div className="flex items-center gap-2">
            <Button
              size="icon"
              className="size-8 rounded-full bg-white/20 hover:bg-white/30 border-none text-white backdrop-blur-md"
              onClick={() => setIsOpen(false)}
            >
              <Icon src="/icons/close.svg" className="size-4" />
            </Button>
          </div>
        </div>

        <div className="bg-card flex flex-col items-center gap-6 p-6">
          <FocusProgress />

          <div className="flex flex-col gap-3 w-full">
            {/* Focus Control Toggle Item */}
            <div
              className={cn("flex items-center justify-between p-3.5 rounded-2xl transition-all border",
                adjustingType === "focus" ? "bg-chart-2/10 border-chart-2" : "bg-muted/30 border-transparent hover:bg-muted/50 cursor-pointer",
                isActive && "opacity-50 cursor-not-allowed"
              )}
              onClick={() => handleToggleAdjust("focus")}
            >
              <div className="flex flex-col">
                <span className="text-[10px] font-bold uppercase text-muted-foreground tracking-widest leading-none mb-1">Focus Duration</span>
                <span className="text-base font-bold">{focusTime} Minutes</span>
              </div>
              <div className={cn("size-8 rounded-full flex items-center justify-center transition-all",
                adjustingType === "focus" ? "bg-chart-2 text-white" : "text-muted-foreground opacity-30"
              )}>
                {adjustingType === "focus" ? <Check className="size-4" /> : <Icon src="/icons/arrow-down.svg" className="size-4 -rotate-90" />}
              </div>
            </div>

            {/* Break Control Toggle Item */}
            <div
              className={cn("flex items-center justify-between p-3.5 rounded-2xl transition-all border",
                adjustingType === "break" ? "bg-chart-4/10 border-chart-4" : "bg-muted/30 border-transparent hover:bg-muted/50 cursor-pointer",
                isActive && "opacity-50 cursor-not-allowed"
              )}
              onClick={() => handleToggleAdjust("break")}
            >
              <div className="flex flex-col">
                <span className="text-[10px] font-bold uppercase text-muted-foreground tracking-widest leading-none mb-1">Break Duration</span>
                <span className="text-base font-bold">{breakTime} Minutes</span>
              </div>
              <div className={cn("size-8 rounded-full flex items-center justify-center transition-all",
                adjustingType === "break" ? "bg-chart-4 text-white" : "text-muted-foreground opacity-30"
              )}>
                {adjustingType === "break" ? <Check className="size-4" /> : <Icon src="/icons/arrow-down.svg" className="size-4 -rotate-90" />}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 w-full">
            {adjustingType ? (
              <Button
                onClick={() => dispatch(setAdjustingType(null))}
                className="flex-1 h-12 rounded-2xl text-base font-bold bg-primary text-primary-foreground hover:opacity-90 transition-all active:scale-95"
              >
                Done Adjusting
              </Button>
            ) : (
              <>
                <Button
                  onClick={handleToggle}
                  className={cn("flex-1 h-12 rounded-2xl text-base font-bold transition-all active:scale-95",
                    isActive ? "bg-destructive text-destructive-foreground hover:bg-destructive/90 shadow-destructive/20 shadow-lg" : "bg-primary text-primary-foreground hover:opacity-90 shadow-primary/20 shadow-lg"
                  )}
                >
                  {isActive ? "Pause Session" : "Start Focus"}
                </Button>
                <Button
                  size="icon"
                  variant="outline"
                  onClick={handleReset}
                  className="h-12 w-12 rounded-2xl border-2 hover:bg-gray-200 transition-colors hover:text-gray-900"
                  title="Reset Session"
                >
                  <RefreshCcw className="size-5" />
                </Button>
              </>
            )}
          </div>

          <div className="flex justify-between w-full px-2 pt-2 border-t border-border/50">
            <div className="flex flex-col">
              <span className="text-[10px] font-bold uppercase text-muted-foreground tracking-widest leading-none mb-1">Total Focused</span>
              <span className="text-sm font-bold text-primary">{convertSecondsToTime(totalFocusSeconds + (isBreak ? 0 : currentSessionSeconds))}</span>
            </div>
            <div className="flex flex-col items-end">
              <span className="text-[10px] font-bold uppercase text-muted-foreground tracking-widest leading-none mb-1">Session Progress</span>
              <span className="text-sm font-bold text-muted-foreground">
                {Math.floor((isActive ? (isBreak ? 0 : currentSessionSeconds) : 0) / 60)}m / {focusTime}m
              </span>
            </div>
          </div>
        </div>

        <div className="bg-muted/30 px-6 py-2 flex items-center justify-between border-t border-border/30">
          <span className="text-[10px] font-medium text-muted-foreground">Focus Score Optimized</span>
          <div className="flex items-center gap-2">
            <div className="size-2 rounded-full bg-chart-4 animate-pulse" />
            <span className="text-[10px] font-medium text-muted-foreground">Active Tracking</span>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
}
