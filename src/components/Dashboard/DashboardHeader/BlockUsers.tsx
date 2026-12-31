import OpenModal from "@/components/Modal/OpenModal";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Skeleton } from "@/components/ui/skeleton";
import { ArrowLeft, XIcon } from "lucide-react";
import { useSearchParams } from "react-router";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { toast } from "sonner";
import { ConfirmDialog } from "@/components/ConfirmDialog";
import { useGetBlockedUsersQuery } from "@/store/api/user.api";
import { useUnblockUserMutation } from "@/store/api/follower.api";

export default function BlockUsers() {
    const [searchParams, setSearchParams] = useSearchParams();
    const { data: blockedUsers, isLoading, isError } = useGetBlockedUsersQuery();

    // unblock user
    const [unblock] = useUnblockUserMutation();

    const handleChange = (open: boolean) => {
        if (!open) {
            searchParams.delete("setting-popover");
            searchParams.delete("setting-tab");
            setSearchParams(searchParams);
        }
    };

    const handleUnblock = async (userId: string) => {
        try {
            const res = await unblock({ userId }).unwrap();

            console.log("Backend response:", res);
            toast.success(res?.message || "User unblocked successfully");

            return res;
        } catch (error) {
            console.error("Unblock error:", error);
            toast.error("Failed to unblock user");
        }
    };


    return (
        <div>
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <OpenModal
                        query={[
                            { modalId: "setting-popover", openId: "setting" },
                            { modalId: "setting-tab", openId: "account-control" },
                        ]}
                    >
                        <button className="group border-border dark:border-input h-7! p-1.5! dark:hover:bg-card cursor-pointer rounded-full border bg-[#F4F5F7] transition-colors dark:bg-input">
                            <ArrowLeft
                                className="text-foreground group-hover:text-primary transition-colors"
                                strokeWidth={2.5}
                                size={16}
                            />
                        </button>
                    </OpenModal>
                    <h3 className="text-2xl font-semibold">Blocked Users</h3>
                </div>
                <button
                    onClick={() => handleChange(false)}
                    className="group border-border dark:border-input h-7! p-1.5! dark:hover:bg-card cursor-pointer rounded-full border bg-[#F4F5F7] transition-colors dark:bg-input"
                >
                    <XIcon
                        className="text-foreground group-hover:text-primary transition-colors"
                        strokeWidth={2.5}
                        size={16}
                    />
                </button>
            </div>

            <div className="bg-[#F4F5F7] dark:bg-input mt-6 rounded-xl px-4 py-6">
                <ScrollArea className="h-112">
                    {isLoading ? (
                        <div className="space-y-3">
                            {Array.from({ length: 5 }).map((_, i) => (
                                <div
                                    key={i}
                                    className="bg-card flex items-center justify-between rounded-2xl px-2.5 py-1.5"
                                >
                                    <div className="flex items-center gap-4">
                                        <Skeleton className="size-12 rounded-full" />
                                        <div className="space-y-2">
                                            <Skeleton className="h-4 w-24" />
                                            <Skeleton className="h-3 w-16" />
                                        </div>
                                    </div>
                                    <Skeleton className="h-7 w-20 rounded-full" />
                                </div>
                            ))}
                        </div>
                    ) : isError ? (
                        <p className="text-destructive py-4 text-center text-sm">
                            Failed to load blocked users list.
                        </p>
                    ) : blockedUsers && blockedUsers.length > 0 ? (
                        blockedUsers.map((item) => (
                            <div
                                key={item.blockedUser.id}
                                className="bg-card mb-3 flex items-center justify-between rounded-2xl px-2.5 py-1.5 last:mb-0"
                            >
                                <div className="flex items-center gap-4">
                                    <Avatar className="size-12">
                                        <AvatarImage
                                            src={item.blockedUser.avatarUrl || ""}
                                            alt={item.blockedUser.username}
                                        />
                                        <AvatarFallback className="from-blue-500 bg-linear-to-br to-purple-500 text-white">
                                            {item.blockedUser.username?.charAt(0).toUpperCase() || "?"}
                                        </AvatarFallback>
                                    </Avatar>
                                    <div className="space-y-1">
                                        <div className="mb-0.5 flex items-center gap-2">
                                            <p className="text-sm font-medium">
                                                {item.blockedUser.name}
                                            </p>
                                            <img
                                                src="/icons/flag.svg"
                                                alt="Flag"
                                                className="h-[10px] w-[13px]"
                                            />
                                        </div>
                                        <p className="border-[#ADDBFF] bg-[#EDF7FF] dark:text-input w-fit rounded-md border px-1.5 py-1 text-[10px] font-normal">
                                            {item.blockedUser.studyField || "Medical Student"}
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-2">
                                    <ConfirmDialog
                                        trigger={
                                            <Button
                                                variant="outline"
                                                className="h-7 cursor-pointer border-gray-100 rounded-full text-[10px] font-medium text-gray-500 hover:bg-gray-50"
                                            >
                                                Unblock
                                            </Button>
                                        }
                                        title="Unblock User?"
                                        description={`Are you sure you want to unblock ${item.blockedUser.name}? They will be able to interact with you again.`}
                                        confirmText="Unblock"
                                        onConfirm={() => handleUnblock(item.blockedUser.id)}
                                    />
                                </div>
                            </div>
                        ))
                    ) : (
                        <p className="text-muted-foreground py-8 text-center text-sm">
                            You haven't blocked any users.
                        </p>
                    )}
                </ScrollArea>
            </div>
        </div>
    );
}
