import Icon from "@/components/Icon";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export default function Report({ disabled }: { disabled: boolean }) {
  const handleReport = () => {
    const promise = new Promise((resolve) => setTimeout(resolve, 2000)); // Simulate a network request
    toast.promise(promise, {
      loading: "Reporting...",
      success: "Report submitted successfully!",
      error: "Failed to submit report.",
    });
    // Add your report logic here
  };
  return (
    <Button
      variant={"outline"}
      size="icon"
      className="dark:border-border m-0 size-fit rounded-full border-[#B0D8B0] bg-[#E6F2E6] p-2"
      onClick={handleReport}
      disabled={disabled}
    >
      <Icon src="/icons/report.svg" />
    </Button>
  );
}
