import Icon from "@/components/Icon";

export default function DailyMotive() {
  return (
    <div className="bg-card flex flex-1 items-start gap-4 rounded-xl p-4">
      <div className="grid size-10 place-content-center rounded-full bg-[#EDF7FF] p-2 text-[#45A1E8]">
        <Icon src="/icons/bulb.svg" className="size-10" />
      </div>
      <div>
        <h2 className="text-lg font-semibold">Daily Motivation</h2>
        <p className="text-muted-foreground text-sm">
          Stay consistent - small steps daily build big results
        </p>
      </div>
    </div>
  );
}
