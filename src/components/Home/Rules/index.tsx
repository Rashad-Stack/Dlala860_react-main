import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { ArrowUp } from "lucide-react";
import { useState, useRef } from "react";
import { useInView } from "framer-motion";
import { cn } from "@/lib/utils";

export default function Rules() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });

  // Change to array of strings for multiple items
  const [openItems, setOpenItems] = useState<string[]>(
    guidelines.map(item => item.id.toString()) // All items open by default
  );

  return (
    <section id="rules" ref={ref} className="container lg:max-w-7xl mx-auto px-4 py-20 relative">
      <div className="bg-[#3e8bcbb0] h-[500px] w-full md:w-3xl lg:w-4xl xl:w-7xl absolute top-[40%] left-[50%] transform -translate-x-1/2 -translate-y-1/2 blur-[80px] rounded-full" />
      <div className="bg-[#3e8bcbb0] h-[500px] w-full md:w-3xl lg:w-4xl xl:w-7xl absolute top-[20%] left-[50%] transform -translate-x-1/2 -translate-y-1/2 blur-[80px] rounded-full" />

      <div className="relative max:w-md mx-auto mb-10">
        <div className={cn(!isInView && "opacity-0", isInView && "animate-fade-in-up")}>
          <h1 className={cn("text-3xl md:text-4xl font-semibold text-center overflow-hidden", !isInView && "opacity-0", isInView && "animate-reveal-lr")}>
            Rules & community guidelines
          </h1>
          <img src="/svgs/yellow-line.svg" alt="Yellow Line" className="w-[80%] md:w-[60%] lg:w-[40%] mx-auto mt-1.5" />
        </div>
      </div>

      <div className={cn(!isInView && "opacity-0", isInView && "animate-fade-in-up-delay-2")}>
        <p className="text-xl font-normal text-center lg:max-w-2xl mx-auto mb-8 relative z-10">
          A safe, inclusive space for focused work. Safety‑recorded for moderation.
          Ages 16+.
        </p>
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
                isInView && `animate-fade-in-up-delay-${index + 4}`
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
                  <ul className="list-disc mt-2 space-y-2 pl-5">
                    {item.description.map((desc, index) => (
                      <li key={index}>
                        {desc}
                      </li>
                    ))}
                  </ul>
                </AccordionContent>
              </div>
            </AccordionItem>
          ))}
        </Accordion>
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
    title: "1. Who can join",
    description: [
      "Ages 16 plus only.",
      "If you are 16 to 17, use an appropriate display name and do not share personal details, for example school, address, phone."
    ],
  },
  {
    id: 2,
    title: "Inclusion and respect",
    description: [
      "Use people’s chosen names and pronouns.",
      "No harassment, hate, or discrimination, including race, ethnicity, nationality, religion, caste, disability, neurodiversity, age, sex, gender identity, sexual orientation, or body size.",
      "Keep language civil, avoid slurs, stereotypes, and demeaning remarks.",
    ],
  },
  {
    id: 3,
    title: "3. Safety and privacy",
    description: [
      "Do not share personal information about yourself or others, no doxxing.",
      "Do not post contact details in public rooms.",
      "No screenshots or recordings of other users.",
      "Platform safety recordings support moderation only, retention 30 days.",
      "Report concerns using the in-room tools or the Contact page.",
    ],
  },
  {
    id: 4,
    title: "4. Room behaviour",
    description: [
      "Stay on topic, rooms are for study and work only.",
      "Keep chat brief during sprints, no spam or excessive pings.",
      "No self promotion or selling outside Creator features.",
      "Follow host or moderator directions in host led rooms.",
      "Avoid off topic debates, for example politics or religion.",
    ]
  },
  {
    id: 5,
    title: "5. Safeguarding for 16 to 17s",
    description: [
      "No one to one private contact invites across large age gaps.",
      "Do not request or share off platform contact with minors, report any pressure to share personal info."

    ]
  },
];
