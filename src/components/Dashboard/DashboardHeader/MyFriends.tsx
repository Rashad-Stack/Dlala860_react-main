import OpenModal from "@/components/Modal/OpenModal";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Skeleton } from "@/components/ui/skeleton";
import {
    useFollowersQuery,
    useRemoveFollowerMutation,
    useBlockUserMutation,
} from "@/store/api/follower.api";
import { ArrowLeft, XIcon } from "lucide-react";
import { useSearchParams } from "react-router";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { toast } from "sonner";
import { ConfirmDialog } from "@/components/ConfirmDialog";

export default function MyFriends() {
    const [searchParams, setSearchParams] = useSearchParams();
    const { data: friends, isLoading, isError } = useFollowersQuery();
    const [unfriend] = useRemoveFollowerMutation();
    const [block] = useBlockUserMutation();

    const handleChange = (open: boolean) => {
        if (!open) {
            searchParams.delete("setting-popover");
            searchParams.delete("setting-tab");
            setSearchParams(searchParams);
        }
    };

    const handleUnfriend = async (id: string) => {
        try {
            await unfriend({ followerId: id }).unwrap();
            toast.success("User unfriended successfully");
        } catch (error) {
            console.error("Unfriend error:", error);
            toast.error("Failed to unfriend user");
            throw error; // Rethrow to let ConfirmDialog handle loading state
        }
    };

    const handleBlock = async (userId: string) => {
        try {
            await block({ userId }).unwrap();
            toast.success("User blocked successfully");
        } catch (error) {
            console.error("Block error:", error);
            toast.error("Failed to block user");
            throw error; // Rethrow to let ConfirmDialog handle loading state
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
                    <h3 className="text-2xl font-semibold">My Friends</h3>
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
                            Failed to load friends list.
                        </p>
                    ) : friends && friends.length > 0 ? (
                        friends.map((item) => (
                            <div
                                key={item.id}
                                className="bg-card mb-3 flex items-center justify-between rounded-2xl px-2.5 py-1.5 last:mb-0"
                            >
                                <div className="flex items-center gap-4">
                                    <Avatar className="size-12">
                                        <AvatarImage
                                            src={item.friend.avatarUrl || ""}
                                            alt={item.friend.username}
                                        />
                                        <AvatarFallback className="from-blue-500 bg-linear-to-br to-purple-500 text-white">
                                            {item.friend.username?.charAt(0).toUpperCase() || "?"}
                                        </AvatarFallback>
                                    </Avatar>
                                    <div className="space-y-1">
                                        <div className="mb-0.5 flex items-center gap-2">
                                            <p className="text-sm font-medium">{item.friend.name}</p>
                                            <img
                                                src="/icons/flag.svg"
                                                alt="Flag"
                                                className="h-[10px] w-[13px]"
                                            />
                                        </div>
                                        <p className="border-[#ADDBFF] bg-[#EDF7FF] dark:text-input w-fit rounded-md border px-1.5 py-1 text-[10px] font-normal">
                                            Medical Student
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-2">
                                    <ConfirmDialog
                                        trigger={
                                            <Button
                                                variant="outline"
                                                className="h-7 cursor-pointer border-gray-100 bg-gray-200 rounded-full text-[10px] font-medium text-red-500 hover:bg-red-50"
                                            >
                                                Unfriend
                                            </Button>
                                        }
                                        title="Unfriend User?"
                                        description={`Are you sure you want to remove ${item.friend.name} from your friends list?`}
                                        confirmText="Unfriend"
                                        variant="destructive"
                                        onConfirm={() => handleUnfriend(item.id)}
                                    />

                                    <ConfirmDialog
                                        trigger={
                                            <Button
                                                variant="outline"
                                                className="h-7 cursor-pointer border-gray-100 rounded-full text-[10px] font-medium text-gray-500 hover:bg-gray-50"
                                            >
                                                Block
                                            </Button>
                                        }
                                        title="Block User?"
                                        description={`Are you sure you want to block ${item.friend.name}? You won't be able to interact with them.`}
                                        confirmText="Block"
                                        variant="destructive"
                                        onConfirm={() => handleBlock(item.id)}
                                    />
                                </div>
                            </div>
                        ))
                    ) : (
                        <p className="text-muted-foreground py-8 text-center text-sm">
                            You haven't added any friends yet.
                        </p>
                    )}
                </ScrollArea>
            </div>
        </div>
    );
}
