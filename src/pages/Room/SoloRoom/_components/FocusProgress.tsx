import { CircleProgress } from "@/components/ui/circle-progress";
import { convertSecondsToTime } from "@/utils/timeConverter";
import { useEffect } from "react";

interface FocusProgressProps {
  maxTime: number;
  currentTime: number;
  setCurrentTime: (time: number | ((prev: number) => number)) => void;
  isPaused: boolean;
}

const STORAGE_KEY = "focus-progress-time";

export default function FocusProgress({ maxTime, currentTime, setCurrentTime, isPaused }: FocusProgressProps) {
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, String(currentTime));
  }, [currentTime]);

  useEffect(() => {
    const interval = setInterval(() => {
      if (!isPaused) {
        setCurrentTime((prevTime: number) => (prevTime > 0 ? prevTime - 1 : 0));
      }
    }, 1000);
    return () => clearInterval(interval);
  }, [isPaused, setCurrentTime]);

  return (
    <div className="relative flex items-center justify-center">
      <CircleProgress
        value={currentTime}
        maxValue={maxTime}
        size={300}
        strokeWidth={20}
        counterClockwise={false}
        getColor={(percentage) => {
          if (percentage > 0.66) return "stroke-[#4CB1FF]";
          if (percentage > 0.33) return "stroke-amber-500";
          return "stroke-rose-500";
        }}
      />
      <span className="absolute inset-0 flex flex-col items-center justify-center text-5xl font-bold">
        {convertSecondsToTime(currentTime)}
        <span className="text-[22px] font-semibold mt-6">Focus Time</span>
      </span>
    </div>
  );
}
