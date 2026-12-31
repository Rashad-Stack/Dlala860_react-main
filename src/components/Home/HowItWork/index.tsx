import Icon from "@/components/Icon";
import { cn } from "@/lib/utils";
import { useInView } from "framer-motion";
import { useRef } from "react";

// Define the type for our card data
interface CardData {
  id: number;
  icon: string;
  description: string;
}

export default function HowItWorks() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <section
      id="how-it-works"
      ref={ref}
      className="relative container mx-auto px-4 py-20 lg:max-w-7xl"
    >
      <div className="absolute top-[55%] left-[50%] h-[700px] w-full -translate-x-1/2 -translate-y-1/2 transform bg-[#3e8bcbb0] blur-[80px] md:w-3xl lg:w-4xl xl:w-6xl" />
      <div className="max:w-md relative mx-auto">
        <div className={cn(!isInView && "opacity-0", isInView && "animate-fade-in-up")}>
          <h1 className={cn("text-center text-3xl font-semibold md:text-4xl overflow-hidden", !isInView && "opacity-0", isInView && "animate-reveal-lr")}>
            How It Works
          </h1>
          <img
            src="/svgs/yellow-line.svg"
            alt="Yellow Line"
            className="mx-auto mt-0.5 w-[50%] md:w-[40%] lg:w-[20%]"
          />
        </div>
      </div>
      <div className={cn(!isInView && "opacity-0", isInView && "animate-fade-in-up-delay-2")}>
        <p className="relative z-10 mx-auto mt-6 text-center text-xl font-normal lg:max-w-3xl">
          Join a room, set a goal, and focus in synced Pomodoro sprints (25/15).
          Track streaks and see your wins. Ages 16+.
        </p>
      </div>
      <div className="mt-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-12">
          {cards.map((card, index) => {
            let colClasses = "";
            if (index === 0) colClasses = "lg:col-start-1 lg:col-end-8"; // 1st card spans col 1 to 3
            if (index === 1) colClasses = "lg:col-start-8 lg:col-end-13"; // 2nd card spans col 4 to 5
            if (index === 2) colClasses = "lg:col-start-1 lg:col-end-4"; // 3rd card spans col 1 to 2
            if (index === 3) colClasses = "lg:col-start-4 lg:col-end-9"; // 4th card spans col 3 to 5
            if (index === 4) colClasses = "lg:col-start-9 lg:col-end-13"; // 5th card spans col 3 to 5
            return (
              <div
                key={card.id}
                className={cn(
                  "bg-landing-card-background relative overflow-hidden rounded-2xl p-7",
                  colClasses,
                  !isInView && "opacity-0",
                  isInView && `animate-fade-in-up-delay-${index + 3}`
                )}
              >
                <div className="absolute -top-[7%] left-[5%] h-[110px] w-[40%] transform rounded-full bg-[#5784b6] blur-[60px]" />
                <div className="relative z-10 mb-6 flex items-center gap-4">
                  <div className="bg-landing-icon-background rounded-lg px-4 py-1.5">
                    <p className="text-foreground text-4xl font-semibold">
                      {index + 1}
                    </p>
                  </div>
                  <div className="bg-landing-icon-background rounded-lg px-2.5 py-2.5">
                    <Icon src={card.icon} className="size-8 text-foreground" />
                  </div>
                </div>
                <p className="relative z-10 flex flex-col gap-4 text-base font-normal text-white md:text-2xl">
                  <span>{card.description}</span>
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Custom CSS animations */}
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
        `}
      </style>
    </section>
  );
}

// Mock data for the cards
const cards: CardData[] = [
  {
    id: 1,
    icon: "/icons/spotlight.svg",
    description:
      "Pick and Join a themed room that fits your study mood (Solo Sprint, Speakers Corner, Public Quiet Room, Private Group Room)",
  },
  {
    id: 2,
    icon: "/icons/goal.svg",
    description: "Set a goal for each sprint. ",
  },
  {
    id: 3,
    icon: "/icons/notebook-text.svg",
    description: "Start sprinting ",
  },
  {
    id: 4,
    icon: "/icons/flame.svg",
    description:
      "Build and Keep your streak, review progress after each session. ",
  },
  {
    id: 5,
    icon: "/icons/handshake.svg",
    description: "Enjoy your hard work and success",
  },
];
