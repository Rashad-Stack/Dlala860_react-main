import Promodoro from "@/assets/svgs/podomo.svg?react";
import Review1 from "@/assets/svgs/review1.svg?react";
import Review2 from "@/assets/svgs/review2.svg?react";
import Review3 from "@/assets/svgs/review3.svg?react";
// import Time from "@/assets/svgs/time.svg?react";
import Users from "@/assets/svgs/users.svg?react";
import VideoChat from "@/assets/svgs/VideoChat.svg?react";
import Icon from "@/components/Icon";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useInView } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useRef } from "react";
import { Link } from "react-router";

export default function Banner() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <section ref={ref} className="relative my-16 px-4">
      {/* Background glow */}
      <div className="absolute top-12 right-0 hidden h-[80%] md:block animate-pulse-slow">
        <img src="/svgs/banner-text.svg" alt="banner text" className="h-full" />
      </div>

      <div>
        {/* Main content - Fade in from bottom */}
        <div className={cn("relative z-20 mx-auto max-w-3xl space-y-7 text-center", !isInView && "opacity-0", isInView && "animate-fade-in-up")}>
          {/* Heading with left-to-right reveal */}
          <h1 className={cn("text-4xl font-extrabold lg:text-[48px] overflow-hidden", !isInView && "opacity-0", isInView && "animate-reveal-lr")}>
            Start a 25‑minute sprint. Finish more today.
          </h1>

          <p className={cn("text-xl font-normal overflow-hidden", !isInView && "opacity-0", isInView && "animate-reveal-lr-delay")}>
            Join a room, set a quick goal, and work in short, energizing sprints
            alongside others. Gentle structure. Real momentum.
          </p>

          {/* Stats section */}
          <div className={cn("flex flex-col items-center justify-center gap-2.5 md:flex-row", !isInView && "opacity-0", isInView && "animate-fade-in-up-delay-3")}>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Icon
                    key={index}
                    src="/icons/review-star.svg"
                    className="size-5 text-[#FFB940] animate-scale"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  />
                ))}
              </div>
              <span className="text-base font-normal text-[#F8F9FA]">
                rated by 100+ people
              </span>
            </div>

            <div className="flex items-center gap-3">
              <div className="size-2 rounded-full bg-[#D9D9D9] md:block" />
              <Users className="size-5 text-[#F8F9FA]" />
              <span className="text-base font-normal text-[#F8F9FA]">
                Up to 250 per room.
              </span>
            </div>

            {/* <div className="flex items-center gap-3">
              <div className="size-2 rounded-full bg-[#D9D9D9] md:block" />
              <Time className="size-5 text-[#F8F9FA]" />
              <span className="text-base font-normal text-[#F8F9FA]">
                2 Mill Focus Minutes logged.
              </span>
            </div> */}
          </div>

          <div className={cn("flex flex-col items-center justify-center gap-2.5 md:flex-row", !isInView && "opacity-0", isInView && "animate-fade-in-up-delay-4")}>
            <div className="flex items-center gap-3">
              <div className="size-2 rounded-full bg-[#D9D9D9] md:block" />
              <span className="text-base font-normal text-[#F8F9FA]">
                No long‑term contracts.
              </span>
            </div>

            {/* <div className="flex md:items-center md:gap-3">
              <div className="mt-2 mr-0.5 size-2 rounded-full bg-[#D9D9D9] md:mt-0 md:mr-0 md:block" />
              <span className="text-base font-normal text-[#F8F9FA]">
                Leave anytime—drop in when you need a push.
              </span>
            </div> */}
          </div>

          {/* CTA Button */}
          <Link
                              to="/?modal=signup"
                              className=""
                            >
          <a href="#pricing" className={cn("inline-block", !isInView && "opacity-0", isInView && "animate-fade-in-up-delay-5")}>
            <Button
              variant={"outline"}
              size={"lg"}
              className="text-foreground hover:text-foreground hover:bg-white transition-all hover:scale-105"
            >
              
                              Join Now
              {/* <span className="text-xl font-medium">Join Now</span> */}
              <ArrowRight className="size-5" />
            </Button>
          </a>
          </Link>
        </div>

        {/* Hero image section */}
        <div className={cn("relative mx-auto mt-10 max-w-2xl", !isInView && "opacity-0", isInView && "animate-fade-in-scale")}>
          {/* Animated glow - centered */}
          <div className="absolute top-[50%] left-[50%] h-[700px] w-full -translate-x-1/2 -translate-y-1/2 transform rounded-full bg-[#3e8bcbb0] blur-[80px] md:w-3xl lg:w-5xl animate-glow" />

          <div className="h-auto w-full">
            <img
              src="/images/banner-bg.svg"
              alt="banner background"
              className="h-full w-full object-cover"
            />
          </div>

          <div className="absolute top-[2.5%] left-[2.1%] z-20 h-[95%] w-[96%] rounded-2xl">
            <img
              src="/images/banner.png"
              alt="banner image"
              className="h-full w-full rounded-2xl object-cover md:rounded-[30px]"
            />
          </div>

          {/* Floating cards with subtle movement */}
          <Promodoro className="absolute right-0 bottom-4 z-20 size-48 max-lg:rotate-6 lg:-right-72 lg:size-72 animate-float-slow" />
          <VideoChat className="absolute -top-20 right-0 z-20 size-20 max-lg:hidden lg:-top-25 lg:-right-32 lg:size-50 animate-float-delay-1" />
          <Review1 className="absolute top-0 left-0 z-20 size-40 lg:top-0 lg:-left-56 lg:size-70 animate-float-delay-2" />
          <Review2 className="absolute top-14 left-0 z-20 size-40 lg:top-24 lg:-left-24 lg:size-70 animate-float-delay-3" />
          <Review3 className="absolute left-0 z-20 size-40 max-lg:top-30 lg:-bottom-10 lg:-left-56 lg:size-70 animate-float-delay-4" />
        </div>
      </div>

      {/* Add custom CSS animations */}
      <style>
        {`
          /* Left to right reveal - 40ms */
          @keyframes revealLR {
            from {
              clip-path: inset(0 100% 0 0);
            }
            to {
              clip-path: inset(0 0 0 0);
            }
          }

          /* Fade in from bottom animations */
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
              transform: translate(-50%, -50%) scale(1);
            }
            50% {
              opacity: 0.5;
              transform: translate(-50%, -50%) scale(1.05);
            }
          }

          @keyframes scale {
            0%, 100% {
              transform: scale(1);
            }
            50% {
              transform: scale(1.1);
            }
          }

          @keyframes pulseSlow {
            0%, 100% {
              opacity: 0.6;
            }
            50% {
              opacity: 1;
            }
          }

          /* Animation classes */
          .animate-fade-in-up {
            animation: fadeInUp 0.8s ease-out;
          }

          .animate-fade-in-up-delay-1 {
            animation: fadeInUp 0.8s ease-out 0.1s both;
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

          .animate-fade-in-scale {
            animation: fadeInScale 1s ease-out 0.6s both;
          }

          .animate-float-slow {
            animation: float 8s ease-in-out infinite;
          }

          .animate-float-delay-1 {
            animation: float 7s ease-in-out infinite 0.5s;
          }

          .animate-float-delay-2 {
            animation: float 9s ease-in-out infinite 1s;
          }

          .animate-float-delay-3 {
            animation: float 8.5s ease-in-out infinite 1.5s;
          }

          .animate-float-delay-4 {
            animation: float 7.5s ease-in-out infinite 2s;
          }

          .animate-glow {
            animation: glow 4s ease-in-out infinite;
          }

          .animate-scale {
            animation: scale 2s ease-in-out infinite;
          }

          .animate-pulse-slow {
            animation: pulseSlow 3s ease-in-out infinite;
          }

          .animate-reveal-lr {
            animation: revealLR 0.04s linear;
          }

          .animate-reveal-lr-delay {
            animation: revealLR 0.04s linear 0.05s both;
          }
        `}
      </style>
    </section>
  );
}
