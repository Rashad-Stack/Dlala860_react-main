import { Button } from "@/components/ui/button";
import FocusProgress from "./FocusProgress";
import Icon from "@/components/Icon";
import { useState } from "react";


export default function FocusTime() {
    const STORAGE_KEY = "focus-progress-time";
    const [originalInitialTime] = useState(300); // Store the original 5 minutes
    const [initialTime, setInitialTime] = useState(300); // Current initial time that can change
    const [currentTime, setCurrentTime] = useState(localStorage.getItem(STORAGE_KEY) ? Number(localStorage.getItem(STORAGE_KEY)) : 300);
    const [isPaused, setIsPaused] = useState(false);
    const [changeClickCount, setChangeClickCount] = useState(0); // Track button clicks

    const handleSetTime = () => {
        localStorage.setItem(STORAGE_KEY, String(currentTime));
        setIsPaused(false);
    }

    const handlePause = () => {
        setIsPaused(!isPaused);
    }
    
    const handleReset = () => {
        setCurrentTime(initialTime);
        localStorage.setItem(STORAGE_KEY, String(initialTime));
        setIsPaused(true);
    }

    const handleChangeTime = () => {
        const newClickCount = changeClickCount + 1;
        setChangeClickCount(newClickCount);
        
        if (newClickCount === 1) {
            // First click: add 5 minutes (300 seconds)
            const newTime = originalInitialTime + 300; // 5 min + 5 min = 10 min
            setInitialTime(newTime);
            setCurrentTime(newTime);
            localStorage.setItem(STORAGE_KEY, String(newTime));
            setIsPaused(true);
        } else if (newClickCount === 2) {
            // Second click: add another 5 minutes (total +10 minutes)
            const newTime = originalInitialTime + 600; // 5 min + 5 min = 10 min
            setInitialTime(newTime);
            setCurrentTime(newTime);
            localStorage.setItem(STORAGE_KEY, String(newTime));
            setIsPaused(true);
        } else if (newClickCount === 3) {
            // Third click: reset to original time and reset counter
            setInitialTime(originalInitialTime);
            setCurrentTime(originalInitialTime);
            localStorage.setItem(STORAGE_KEY, String(originalInitialTime));
            setChangeClickCount(0); // Reset counter
            setIsPaused(true);
        }
        
        // console.log(`Change clicked ${newClickCount} times. Time: ${Math.floor(initialTime / 60)}:${(initialTime % 60).toString().padStart(2, '0')}`);
    }

    return (
        <section className="">
            <div>
                <FocusProgress maxTime={initialTime} currentTime={currentTime} setCurrentTime={setCurrentTime} isPaused={isPaused} />
            </div>
            
            <div>
                <div className="grid place-items-center mt-12 mb-4">
                    <Button disabled={!isPaused} onClick={handleSetTime} size={"lg"} className="!bg-[#4CB1FF] text-xl font-medium">
                        <Icon src="/icons/play.svg" className="size-6" />
                        <span>Start Session</span>
                    </Button>
                </div>
                <div className="space-x-4">
                    <Button onClick={handleChangeTime} size={"lg"} variant="outline" className="!border-2 !border-primary text-xl font-medium hover:bg-transparent hover:text-foreground dark:!bg-transparent">
                        <Icon src="/icons/change.svg" className="size-6" />
                        <span>Change</span>
                    </Button>
                    <Button onClick={handlePause} size={"lg"} variant="outline" className="!border-2 !border-primary text-xl font-medium hover:bg-transparent hover:text-foreground dark:!bg-transparent">
                        {isPaused ? <Icon src="/icons/play.svg" className="size-6" /> : <Icon src="/icons/pause.svg" className="size-6" />}
                        <span>{isPaused ? "Resume" : "Pause"}</span>
                    </Button>
                    <Button onClick={handleReset} size={"lg"} variant="outline" className="!border-2 !border-primary text-xl font-medium hover:bg-transparent hover:text-foreground dark:!bg-transparent">
                        <Icon src="/icons/reset.svg" className="size-6" />
                        <span>Reset</span>
                    </Button>
                </div>
                <p className="text-[22px] font-normal mt-5 text-center">Stay focused. You're  doing great...</p>
            </div>
        </section>
    )
}
