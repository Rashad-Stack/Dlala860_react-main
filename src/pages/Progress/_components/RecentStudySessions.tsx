import Icon from "@/components/Icon";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useGetProgressCardsQuery } from "@/store/api/progress.api";
import { useJoinMutation } from "@/store/api/room.api";
import { Skeleton } from "@/components/ui/skeleton";
import { useState } from "react";
import { useNavigate } from "react-router";
import { toast } from "sonner";


export default function RecentStudySessions() {
    const { data: progressCards, isLoading } = useGetProgressCardsQuery()
    const [join, { isLoading: isJoining }] = useJoinMutation();
    const navigate = useNavigate();
    const [joiningRoomId, setJoiningRoomId] = useState<string | null>(null);

    const handleJoinAgain = async (roomId: string) => {
        if (joiningRoomId) return; // Prevent multiple clicks

        setJoiningRoomId(roomId);
        const toastId = toast.loading("Joining room...");

        try {
            await join({ roomId }).unwrap();
            toast.success("Successfully joined the room!", { id: toastId });
            navigate(`/dashboard/rooms/${roomId}`);
        } catch (error: unknown) {
            console.error("Failed to join the room:", error);

            const err = error as { status?: number; data?: { message?: string } };

            if (err.status === 400 && err.data?.message?.includes("already")) {
                toast.success("You're already in this room!", { id: toastId });
                navigate(`/dashboard/rooms/${roomId}`);
            } else {
                toast.error(err.data?.message || "Failed to join the room.", {
                    id: toastId,
                });
            }
        } finally {
            setJoiningRoomId(null);
        }
    };

    if (isLoading) {
        return (
            <Card className="border-none rounded-md py-0 p-6">
                <CardHeader className="p-0">
                    <CardTitle className="text-lg font-bold mb-2">Recent Study Sessions</CardTitle>
                </CardHeader>
                <CardContent className="p-0 space-y-4">
                    {[1, 2].map((i) => (
                        <div key={i} className="flex flex-col md:flex-row items-center justify-between gap-4 bg-card-background p-6 rounded-md relative mt-4">
                            <div className="flex items-center gap-4">
                                <Skeleton className="size-10 rounded-full" />
                                <div className="space-y-2">
                                    <Skeleton className="h-6 w-38" />
                                    <Skeleton className="h-4 w-24" />
                                </div>
                            </div>
                            <Skeleton className="h-8 w-24 rounded-md" />
                        </div>
                    ))}
                </CardContent>
            </Card>
        );
    }

    return (
        <Card className="border-none rounded-md py-0 p-6">
            <CardHeader className="p-0">
                <CardTitle className="text-lg font-bold mb-2">Recent Study Sessions</CardTitle>
            </CardHeader>
            {
                progressCards?.recentStudySessions?.map(hall => (
                    <CardContent key={hall.id} className="flex flex-col md:flex-row items-center justify-between gap-4 bg-card-background p-6 rounded-md relative mt-4">
                        <div className="flex items-center gap-4">
                            <div className="bg-white-background border border-border p-2 rounded-full">
                                <Icon src="/icons/people.svg" className="size-6" />
                            </div>
                            <div>
                                <p className="text-xl font-medium">{hall.name}</p>
                                <span className="text-lg font-normal text-muted-foreground">{hall.membersCount} members</span>
                            </div>
                        </div>
                        <div>
                            <Button
                                variant="outline"
                                className="bg-[#008000] dark:hover:bg-[#008000] dark:bg-[#008000] text-white md:absolute md:bottom-6 md:right-6 !text-sm h-6.5 font-normal border-none"
                                onClick={() => handleJoinAgain(String(hall.id))}
                                disabled={isJoining || joiningRoomId === String(hall.id)}
                            >
                                {joiningRoomId === String(hall.id) ? "Joining..." : "Join Again"}
                            </Button>
                        </div>
                    </CardContent>
                ))
            }
        </Card>
    )
}
