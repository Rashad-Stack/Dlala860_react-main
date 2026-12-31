import Icon from "@/components/Icon";
import { Button } from "@/components/ui/button";
import { usePlansQuery } from "@/store/api/home.api";
import {
  useCheckoutMutation,
  useDeleteSubscriptionMutation,
} from "@/store/api/payment.api";
import { DollarSign } from "lucide-react";
import { useMemo } from "react";
import { toast } from "sonner";

export default function ManageSubscription() {
  const { data: plans } = usePlansQuery();
  const [checkout, { isLoading }] = useCheckoutMutation();
  const [deleteSubscription] = useDeleteSubscriptionMutation();

  // Sort plans safely by order
  const sortedPlans = useMemo(() => {
    if (!plans || plans.length === 0) return [];
    return [...plans].sort(
      (a, b) =>
        (a.order ?? Number.MAX_SAFE_INTEGER) -
        (b.order ?? Number.MAX_SAFE_INTEGER)
    );
  }, [plans]);

  const handleCheckout = async (plan: any) => {
    const toastId = toast.loading("Redirecting to payment...");

    try {
      const res = await checkout({
        planId: plan.id,
        billingCycle: plan.period?.toUpperCase() || "MONTHLY",
      }).unwrap();

      sessionStorage.setItem("stripeSessionId", res.sessionId);

      toast.success("Redirecting to Stripe checkout...", { id: toastId });

      window.location.href = res.url;
    } catch (error: any) {
      toast.error(error?.data?.message || "Payment initialization failed", {
        id: toastId,
      });
    }
  };

  const handleCancelSubscription = async (subscriptionId: string) => {
    const toastId = toast.loading("Cancelling subscription...");

    try {
      await deleteSubscription(subscriptionId).unwrap();

      toast.success("Subscription cancelled successfully", { id: toastId });
    } catch (error: any) {
      toast.error(
        error?.data?.message || "Failed to cancel subscription",
        { id: toastId }
      );
    }
  };

  return (
    <main className="container mx-auto space-y-4 max-lg:px-2 lg:max-w-7xl">
      <h1 className="mb-7 text-2xl font-bold md:text-3xl">
        Manage Subscription
      </h1>

      <div className="mt-16 flex flex-col items-center justify-center gap-6 lg:flex-row">
        {sortedPlans.map((card) => (
          <div
            key={card.id}
            className="hover:bg-landing-card-background group flex w-full flex-col justify-end overflow-hidden rounded-2xl bg-[#A7B1BC] duration-300 ease-in-out"
          >
            <div className="mb-5 space-y-2 pt-10 text-center text-[#3a3a3a] duration-300 ease-in-out group-hover:text-white">
              <h1 className="text-3xl font-semibold">{card.title}</h1>
              <p className="text-lg font-medium">{card.subtitle}</p>
            </div>

            <div className="bg-[#CCD2D8] px-5 pt-5 pb-5 duration-300 ease-in-out group-hover:bg-[#5c6284] md:rounded-t-full">
              <div>
                <div
                  className={`flex items-baseline justify-center text-center text-[#3a3a3a] duration-300 ease-in-out group-hover:text-white ${
                    card.badge ? "mb-4" : "mb-7"
                  }`}
                >
                  <div className="relative">
                    <span className="absolute -top-2 -left-3">
                      <DollarSign className="h-4 w-4" />
                    </span>

                    <h2 className="text-4xl font-bold">{card.price}/</h2>
                  </div>

                  <span className="text-sm">{card.period}</span>
                </div>

                {card.badge && (
                  <div className="mb-7 text-center">
                    <span className="text-foreground inline-block rounded-md bg-[#A7B1BC] px-3 py-1 text-sm font-medium duration-300 ease-in-out group-hover:bg-[#3b4368] group-hover:text-white">
                      {card.badge}
                    </span>
                  </div>
                )}

                <div className="text-foreground group-hover:!text-foreground mx-auto max-w-[95%] space-y-3 rounded-2xl bg-[#a7b1bc] px-7 py-4 text-base font-medium duration-300 ease-in-out group-hover:bg-white">
                  {card.features?.map((feature: string, index: number) => (
                    <p
                      key={index}
                      className="flex items-center gap-3 duration-300 ease-in-out group-hover:text-black"
                    >
                      <Icon
                        src="/svgs/check.svg"
                        className="group-hover:text-landing-card-background text-white duration-300 ease-in-out"
                      />

                      <span className="text-base max-sm:text-sm dark:text-black">
                        {feature}
                      </span>
                    </p>
                  ))}

                  <Button
                    variant="outline"
                    disabled={isLoading}
                    onClick={() =>
                      card.title === "Student"
                        ? handleCancelSubscription(card.id)
                        : handleCheckout(card)
                    }
                    className="group-hover:!bg-landing-card-background hover:!bg-landing-card-background mt-6 h-12 w-full font-medium text-[#3a3a3a] duration-300 ease-in-out group-hover:!text-white hover:!text-white md:text-xl dark:border-none dark:bg-white"
                  >
                    {card.title === "Student"
                      ? "Cancel Plan"
                      : "Upgrade"}
                  </Button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}