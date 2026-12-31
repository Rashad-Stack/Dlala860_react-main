import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { ArrowUp } from "lucide-react";
import { useState, useRef } from "react";
import { useInView } from "framer-motion";
import { cn } from "@/lib/utils";

export default function FAQ() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-10%" });

    // Change to array of strings for multiple items
    const [openItems, setOpenItems] = useState<string[]>(
        guidelines.map(item => item.id.toString()) // All items open by default
    );

    return (
        <section id="faq" ref={ref} className="relative py-20 overflow-hidden">
            <div className="bg-[#3e8bcbb0] h-[500px] w-full md:w-3xl lg:w-4xl xl:w-7xl absolute bottom-20 -right-40  blur-[80px] rounded-full" />
            <div className="container lg:max-w-7xl mx-auto px-4 py-20 relative">
                <div className="bg-[#3e8bcbb0] h-[500px] w-full md:w-3xl lg:w-4xl xl:w-7xl absolute top-[40%] left-[50%] transform -translate-x-1/2 -translate-y-1/2 blur-[80px] rounded-full" />
                <div className="bg-[#3e8bcbb0] h-[500px] w-full md:w-3xl lg:w-4xl xl:w-7xl absolute top-[20%] left-[50%] transform -translate-x-1/2 -translate-y-1/2 blur-[80px] rounded-full" />

                <div className="relative max:w-md mx-auto mb-10">
                    <div className={cn(!isInView && "opacity-0", isInView && "animate-fade-in-up")}>
                        <h1 className={cn("text-3xl md:text-4xl font-semibold text-center overflow-hidden", !isInView && "opacity-0", isInView && "animate-reveal-lr")}>FAQ</h1>
                        <img src="/svgs/yellow-line.svg" alt="Yellow Line" className="w-32 mx-auto mt-1.5" />
                    </div>
                </div>
                <div className={cn(!isInView && "opacity-0", isInView && "animate-fade-in-up-delay-2")}>
                    <p className="text-xl font-normal text-center lg:max-w-3xl mx-auto mb-8 relative z-10">Quick answers about rooms, safety recording, pricing, and privacy. Ages 16+.</p>
                </div>
                <div className={cn(!isInView && "opacity-0", isInView && "animate-fade-in-up-delay-3")}>
                    <Accordion
                        type="multiple"
                        className="w-full space-y-4"
                        defaultValue={guidelines.map(item => item.id.toString())}
                        onValueChange={(value) => setOpenItems(value)}
                    >
                        {guidelines.map((item, index) => (
                            <AccordionItem
                                key={item.id}
                                value={`${item.id}`}
                                className={cn(
                                    "bg-landing-card-background rounded-md border-none p-4 px-7 relative overflow-hidden",
                                    !isInView && "opacity-0",
                                    isInView && `animate-fade-in-up-delay-${Math.min(index + 4, 8)}`
                                )}
                            >
                                <div className="bg-[#5784b6] h-[90%] w-[20%] absolute -top-[7%] right-[7%] transform blur-[60px] rounded-full " />
                                <div className="relative z-10">
                                    <AccordionTrigger className="text-left text-white text-2xl font-semibold py-4">
                                        <div className="flex items-center justify-between w-full">
                                            <span>{item.title}</span>
                                            <div className="bg-landing-icon-background p-2.5 rounded-md">
                                                <ArrowUp className={`text-foreground pointer-events-none size-7 shrink-0 translate-y-0.5 transition-transform duration-200 ${openItems.includes(item.id.toString()) ? "rotate-180" : ""}`} />
                                            </div>
                                        </div>
                                    </AccordionTrigger>
                                    <AccordionContent className="text-white text-lg pb-4">
                                        <p>
                                            {item.description}
                                        </p>
                                    </AccordionContent>
                                </div>
                            </AccordionItem>
                        ))}
                    </Accordion>
                </div>
            </div>

            <style>
                {`
                    @keyframes revealLR {
                        from { clip-path: inset(0 100% 0 0); }
                        to { clip-path: inset(0 0 0 0); }
                    }
                    @keyframes fadeInUp {
                        from { opacity: 0; transform: translateY(30px); }
                        to { opacity: 1; transform: translateY(0); }
                    }
                    .animate-reveal-lr { animation: revealLR 0.04s linear; }
                    .animate-fade-in-up { animation: fadeInUp 0.8s ease-out; }
                    .animate-fade-in-up-delay-2 { animation: fadeInUp 0.8s ease-out 0.2s both; }
                    .animate-fade-in-up-delay-3 { animation: fadeInUp 0.8s ease-out 0.3s both; }
                    .animate-fade-in-up-delay-4 { animation: fadeInUp 0.8s ease-out 0.4s both; }
                    .animate-fade-in-up-delay-5 { animation: fadeInUp 0.8s ease-out 0.5s both; }
                    .animate-fade-in-up-delay-6 { animation: fadeInUp 0.8s ease-out 0.6s both; }
                    .animate-fade-in-up-delay-7 { animation: fadeInUp 0.8s ease-out 0.7s both; }
                    .animate-fade-in-up-delay-8 { animation: fadeInUp 0.8s ease-out 0.8s both; }
                `}
            </style>
        </section>
    )
}


const guidelines = [
    {
        id: 1,
        title: "What is The Virtual Study Hall?",
        description: "A live online space where people study or work together in quiet focus rooms with timers and light check ins.",
    },
    {
        id: 2,
        title: "Inclusion and respectAre sessions recorded?",
        description: "Yes, for safety/moderation only; not shared; auto‑delete in 30 days.",
    },
    {
        id: 3,
        title: "Who can join?",
        description: "Ages 16+.",
    },
    {
        id: 4,
        title: "How many people per room?",
        description: "Up to 250."
    },
    {
        id: 5,
        title: "What’s the sprint/break timing?",
        description: "25 minutes /15 minutes."
    },
    {
        id: 6,
        title: "Can I create private rooms?",
        description: "Yes—share the invite link/code."
    },
    {
        id: 7,
        title: "Is there a free option?",
        description: "Yes: Free forever with 3 hrs video/week + streak board."
    },
    {
        id: 8,
        title: "Do I need a camera?",
        description: "No. Mic is muted by default. Camera is optional."
    },
    {
        id: 9,
        title: "Do you support neurodivergent users?",
        description: "Short cycles, predictable structure, and clear rules help reduce overwhelm."
    },
    {
        id: 10,
        title: "What data do you collect?",
        description: "Minimal account and usage data; see Privacy Policy."
    },
];
