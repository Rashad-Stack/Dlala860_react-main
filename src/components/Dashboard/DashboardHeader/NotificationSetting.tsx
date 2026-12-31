import { Button } from "@/components/ui/button";
import { DropdownMenuSeparator } from "@/components/ui/dropdown-menu";
import { Switch } from "@/components/ui/switch";
import { Label } from "@radix-ui/react-label";


export default function NotificationSetting() {
    return (
        <div className="">
            <div className="flex items-center justify-between gap-2 py-3">
                <Label htmlFor="study-reminder" className="text-lg font-medium">Study Reminder</Label>
                <Switch id="study-reminder" className="data-[state=unchecked]:bg-[#CCD2D8] data-[state=checked]:bg-[#CCD2D8] dark:data-[state=checked]:bg-input h-5.5 w-12 cursor-pointer" />
            </div>
            <DropdownMenuSeparator />
            <div className="flex items-center justify-between gap-2 py-3">
                <Label htmlFor="goals-progress-alerts" className="text-lg font-medium">Goals Progress Alerts</Label>
                <Switch id="goals-progress-alerts" className="data-[state=unchecked]:bg-[#CCD2D8] data-[state=checked]:bg-[#CCD2D8] h-5.5 w-12 cursor-pointer dark:data-[state=checked]:bg-input" />
            </div>
            <DropdownMenuSeparator />
            <div className="flex items-center justify-between gap-2 py-3">
                <Label htmlFor="break-reminder" className="text-lg font-medium">Break Reminder</Label>
                <Switch id="break-reminder" className="data-[state=unchecked]:bg-[#CCD2D8] data-[state=checked]:bg-[#CCD2D8] h-5.5 w-12 cursor-pointer dark:data-[state=checked]:bg-input" />
            </div>
            <DropdownMenuSeparator />

            <div className="absolute bottom-6 left-6">
                <Button className="text-sm font-medium rounded-full dark:bg-input">
                    Save Changes
                </Button>
            </div>
        </div>
    )
}
