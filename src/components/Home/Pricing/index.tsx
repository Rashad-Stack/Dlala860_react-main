import Icon from "@/components/Icon";
import useModal from "@/components/Modal/useModal";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useGetMeQuery } from "@/store/api/auth.api";
import { usePlansQuery, useSubscriptionMutation } from "@/store/api/home.api";
import type { Plan } from "@/types";
import { DollarSign } from "lucide-react";
import { toast } from "sonner";
import { useRef, useMemo } from "react";
import { useInView } from "framer-motion";
import { cn } from "@/lib/utils";

export default function Pricing() {
  const { data: plans } = usePlansQuery();
  const [subscribe, { isLoading }] = useSubscriptionMutation();
  const { data: user } = useGetMeQuery();
  const { open } = useModal();

  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });

  // ✅ Sort plans safely by order (ascending)
  const sortedPlans = useMemo(() => {
    if (!plans || plans.length === 0) return [];
    return [...plans].sort(
      (a, b) => (a.order ?? Number.MAX_SAFE_INTEGER) - (b.order ?? Number.MAX_SAFE_INTEGER)
    );
  }, [plans]);

  const handleSubscribe = async (plan: Plan) => {
    const toastId = toast.loading("Processing your subscription...");
    try {
      if (!plan.id) throw new Error("Plan ID is required for subscription.");

      const userId = user?.id;
      if (!userId) {
        open([
          {
            modalId: "modal",
            openId: "login",
          },
        ]);
        toast.error("You need to be logged in to subscribe.", { id: toastId });
        return;
      }

      await subscribe({
        userId,
        planId: plan.id,
        billingCycle: plan.period.toUpperCase(),
      }).unwrap();

      toast.success("Subscription successful!", { id: toastId });
    } catch (error) {
      const err = error as Error;
      toast.error(err.message || "Subscription failed. Please try again.", {
        id: toastId,
      });
    }
  };

  return (
    <section
      id="pricing"
      ref={ref}
      className="relative container mx-auto px-4 py-20 lg:max-w-7xl"
    >
      <div className="absolute top-[55%] left-[50%] h-[700px] w-full -translate-x-1/2 -translate-y-1/2 transform rounded-full bg-[#3e8bcbb0] blur-[80px] md:w-3xl lg:w-4xl xl:w-7xl" />

      <div className="max:w-md relative z-10 mx-auto">
        <div
          className={cn(
            !isInView && "opacity-0",
            isInView && "animate-fade-in-up"
          )}
        >
          <h1
            className={cn(
              "text-center text-3xl font-semibold md:text-4xl overflow-hidden",
              !isInView && "opacity-0",
              isInView && "animate-reveal-lr"
            )}
          >
            Pricing
          </h1>
          <img
            src="/svgs/yellow-line.svg"
            alt="Yellow Line"
            className="mx-auto mt-1.5 w-[35%] md:w-[22%] lg:w-[12%]"
          />
        </div>
      </div>

      <div
        className={cn(
          !isInView && "opacity-0",
          isInView && "animate-fade-in-up-delay-2"
        )}
      >
        <p className="relative z-10 mx-auto mt-6 text-center text-xl font-normal lg:max-w-3xl">
          Join for free today. Upgrade when you’re ready.
        </p>
      </div>

      <div className="mt-16 grid items-center justify-center gap-6 sm:grid-cols-2 md:grid-cols-3 lg:flex-row">
        {sortedPlans.map((plan, index) => (
          <div
            key={plan.id}
            className={cn(
              "bg-landing-icon-background hover:bg-landing-card-background group relative z-10 flex w-full flex-col justify-end overflow-hidden rounded-2xl duration-300 ease-in-out",
              !isInView && "opacity-0",
              isInView && `animate-fade-in-up-delay-${index + 3}`
            )}
          >
            {plan.second_badge && (
              <div className="absolute top-6.5 -right-1.5 z-20 rotate-40">
                <Badge className="bg-[#5c6284] text-white">
                  {plan.second_badge}
                </Badge>
              </div>
            )}

            <div className="mb-5 space-y-2 pt-10 text-center text-[#3a3a3a] duration-300 ease-in-out group-hover:text-white">
              <h1 className="text-3xl font-semibold">{plan.title}</h1>
              <p className="text-lg font-medium">{plan.subtitle}</p>
            </div>

            <div className="bg-white px-5 pt-5 pb-5 duration-300 ease-in-out group-hover:bg-[#5c6284] md:rounded-t-full">
              <div>
                <div
                  className={`flex items-baseline justify-center text-center text-[#3a3a3a] duration-300 ease-in-out group-hover:text-white ${
                    plan.badge ? "mb-4" : "mb-7"
                  }`}
                >
                  <div className="relative">
                    <span className="absolute -top-2 -left-3">
                      <DollarSign className="h-4 w-4" />
                    </span>
                    <h2 className="text-4xl font-bold">{plan.price}/</h2>
                  </div>
                  <span className="text-sm">{plan.period}</span>
                </div>

                {plan.badge && (
                  <div className="mb-7 text-center">
                    <span className="inline-block rounded-md bg-[#3b4368] px-3 py-1 text-sm font-medium text-white duration-300 ease-in-out">
                      {plan.badge}
                    </span>
                  </div>
                )}

                <div className="group-hover:!text-foreground mx-auto max-w-[95%] space-y-3 rounded-2xl bg-[#5c6284] px-7 py-4 text-base font-medium text-white duration-300 ease-in-out group-hover:bg-white">
                  {plan.features.map((feature, fIndex) => (
                    <p
                      key={fIndex}
                      className="flex items-center gap-3 duration-300 ease-in-out group-hover:text-black"
                    >
                      <Icon
                        src="/svgs/check.svg"
                        className="group-hover:text-landing-card-background duration-300 ease-in-out"
                      />
                      <span className="text-base max-sm:text-sm">
                        {feature}
                      </span>
                    </p>
                  ))}

                  <Button
                    variant="outline"
                    className="group-hover:!bg-landing-card-background hover:!bg-landing-card-background mt-6 h-12 w-full font-medium text-[#3a3a3a] duration-300 ease-in-out group-hover:!text-white hover:!text-white md:text-xl"
                    onClick={() => handleSubscribe(plan)}
                    disabled={isLoading}
                  >
                    {plan.buttonText}
                  </Button>
                </div>
              </div>
            </div>
          </div>
        ))}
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
        `}
      </style>
    </section>
  );
}