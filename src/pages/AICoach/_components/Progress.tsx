import { CircleProgress } from "@/components/ui/circle-progress";

export default function Progress() {
  return (
    <div className="bg-card flex flex-1 flex-col gap-6 rounded-xl p-5">
      <h1 className="text-[22px] font-semibold">Current Goal Progress</h1>
      <div className="relative flex items-center justify-center">
        <CircleProgress
          value={67}
          maxValue={100}
          size={200}
          strokeWidth={10}
          counterClockwise={false}
          getColor={(percentage) => {
            if (percentage > 0.66) return "stroke-[#4CB1FF]";
            if (percentage > 0.33) return "stroke-amber-500";
            return "stroke-rose-500";
          }}
        />
        <span className="absolute inset-0 flex items-center justify-center text-5xl font-bold">
          67%
        </span>
      </div>
      <p className="text-muted-foreground text-center text-base font-normal">
        Study 2 hours daily for 30 days
      </p>
    </div>
  );
}
