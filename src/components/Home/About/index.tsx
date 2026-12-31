// import useModal from "@/components/Modal/useModal";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
// import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useInView } from "framer-motion";
import { useRef } from "react";

export default function About() {
  // const { open } = useModal();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <section
      id="about"
      ref={ref}
      className="relative flex min-h-screen items-center pb-10"
    >
      <div className="absolute top-1/2 right-0 h-[550px] w-[70%] transform rounded-full bg-[#3e8bcbb0] blur-[150px] animate-glow" />
      <div className="container mx-auto px-4 py-20 lg:max-w-7xl">
        <div className="max:w-md relative mx-auto">
          <div className={cn(!isInView && "opacity-0", isInView && "animate-fade-in-up")}>
            <h1 className={cn("text-center text-3xl font-semibold md:text-4xl overflow-hidden", !isInView && "opacity-0", isInView && "animate-reveal-lr")}>
              About us
            </h1>
            <img
              src="/svgs/yellow-line.svg"
              alt="Yellow Line"
              className={cn("mx-auto mt-0.5 w-76", !isInView && "opacity-0", isInView && "animate-reveal-lr")}
            />
          </div>
        </div>
        <div className="relative z-10 mt-10 flex flex-col items-center justify-between gap-26 lg:flex-row">
          {/* left side - animated */}
          <div className={cn("relative", !isInView && "opacity-0", isInView && "animate-fade-in-scale")}>
            <div className="relative overflow-hidden rounded-2xl">
              <div className="bg-landing-background/20 absolute inset-0 rounded-2xl" />
              <img
                src="/images/laptop.jpg"
                alt="Laptop"
                className={cn("h-60 w-60 rounded-2xl object-cover md:h-78 md:w-78", !isInView && "opacity-0", isInView && "animate-reveal-lr")}
              />
            </div>
            <div className={cn("absolute top-6 -right-6 h-60 w-60 md:top-22 md:-right-8 md:h-78 md:w-78 overflow-hidden rounded-2xl", !isInView && "opacity-0", isInView && "animate-float-delay-1")}>
              <img
                src="/images/book.jpg"
                alt="Book"
                className={cn("h-full w-full rounded-2xl object-cover", !isInView && "opacity-0", isInView && "animate-reveal-lr")}
              />
            </div>
          </div>
          {/* right side */}
          <div className={cn("flex-1", !isInView && "opacity-0", isInView && "animate-fade-in-up-delay-2")}>
            <p className="text-justify text-lg font-light md:text-xl">
              We're building a kinder, safer way to focus together—short
              sprints, simple rules, and a helpful community. Safety‑recorded.
              Ages 16+.
            </p>

            <div className={cn("mb-5", !isInView && "opacity-0", isInView && "animate-fade-in-up-delay-3")}>
              <h1 className="mt-6 mb-2 text-2xl font-medium">Our mission</h1>
              <p className="text-justify text-lg font-light md:text-xl">
                Our mission is to help people build consistent, confidence
                boosting study and work habits. We create respectful rooms,
                clear routines, and gentle nudges that make deep work easier
                every day. We measure what matters, celebrate progress, and keep
                privacy at the centre. One session at a time, we turn effort
                into results.
              </p>
            </div>
            <div className={cn(!isInView && "opacity-0", isInView && "animate-fade-in-up-delay-4")}>
              <h1 className="mb-2 text-2xl font-medium">Why we exist</h1>
              <p className="text-justify text-lg font-light md:text-xl">
                Working alone is tough. Distractions creep in, motivation dips,
                and good intentions fade by lunchtime. The Virtual Study Hall
                exists to make focused work feel simple, social, and
                sustainable. We give you structure that lowers friction, a
                community that keeps you accountable, and small wins that build
                real momentum. Show up, start the timer, work alongside others,
                and leave proud of what you finished.
              </p>
            </div>

            <div className={cn("mt-6 flex flex-col items-center justify-between gap-4 md:flex-row", !isInView && "opacity-0", isInView && "animate-fade-in-up-delay-5")}>
              <div>
                <div className="px-5 py-4">
                  <ul className="mt-2 list-disc space-y-1 text-base">
                    <li>Focus is easier together.</li>
                    <li>Calm structure. Kind community.</li>
                    <li>Built around real brains and real lives.</li>
                  </ul>
                </div>

                <div className="mt-9 mb-[18px] flex items-center gap-4">
                  <div className="*:data-[slot=avatar]:ring-background flex -space-x-2 *:data-[slot=avatar]:ring-2 *:data-[slot=avatar]:ring-offset-0">
                    {[
                      "https://randomuser.me/api/portraits/men/32.jpg",
                      "https://randomuser.me/api/portraits/women/68.jpg",
                      "https://randomuser.me/api/portraits/women/12.jpg",
                      "https://randomuser.me/api/portraits/women/45.jpg",
                    ].map((avatar, index) => (
                      <Avatar key={index}>
                        <AvatarImage
                          src={avatar}
                          alt={`@user${index}`}
                          className="object-cover"
                        />
                        <AvatarFallback className="uppercase">{`User ${index}`}</AvatarFallback>
                      </Avatar>
                    ))}
                  </div>
                  <p>10K+ other members</p>
                </div>
              </div>
            </div>
            {/* <Button
              variant={"outline"}
              size={"lg"}
              className={cn("hover:text-foreground hover:bg-white transition-all hover:scale-105", !isInView && "opacity-0", isInView && "animate-fade-in-up-delay-6")}
              onClick={() =>
                open([
                  {
                    modalId: "modal",
                    openId: "signup",
                  },
                ])
              }
            >
              <span className="text-foreground text-xl font-medium">
                Start Free
              </span>
            </Button> */}
          </div>
        </div>
      </div>

      {/* Shared animations from Banner */}
      <style>
        {`
          @keyframes revealLR {
            from {
              clip-path: inset(0 100% 0 0);
            }
            to {
              clip-path: inset(0 0 0 0);
            }
          }

          @keyframes fadeInUp {
            from {
              opacity: 0;
              transform: translateY(30px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          @keyframes fadeInScale {
            from {
              opacity: 0;
              transform: scale(0.95);
            }
            to {
              opacity: 1;
              transform: scale(1);
            }
          }

          @keyframes float {
            0%, 100% {
              transform: translateY(0px) translateX(0px);
            }
            25% {
              transform: translateY(-10px) translateX(5px);
            }
            50% {
              transform: translateY(-5px) translateX(-5px);
            }
            75% {
              transform: translateY(-15px) translateX(3px);
            }
          }

          @keyframes glow {
            0%, 100% {
              opacity: 0.3;
              transform: scale(1);
            }
            50% {
              opacity: 0.5;
              transform: scale(1.05);
            }
          }

          .animate-reveal-lr {
            animation: revealLR 0.02s linear both;
          }

          .animate-fade-in-up {
            animation: fadeInUp 0.8s ease-out;
          }

          .animate-fade-in-up-delay-2 {
            animation: fadeInUp 0.8s ease-out 0.2s both;
          }

          .animate-fade-in-up-delay-3 {
            animation: fadeInUp 0.8s ease-out 0.3s both;
          }

          .animate-fade-in-up-delay-4 {
            animation: fadeInUp 0.8s ease-out 0.4s both;
          }

          .animate-fade-in-up-delay-5 {
            animation: fadeInUp 0.8s ease-out 0.5s both;
          }

          .animate-fade-in-up-delay-6 {
            animation: fadeInUp 0.8s ease-out 0.6s both;
          }

          .animate-fade-in-scale {
            animation: fadeInScale 1s ease-out 0.2s both;
          }

          .animate-float-delay-1 {
            animation: float 7s ease-in-out infinite 0.5s;
          }

          .animate-glow {
            animation: glow 4s ease-in-out infinite;
          }
        `}
      </style>
    </section>
  );
}
