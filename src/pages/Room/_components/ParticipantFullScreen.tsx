import { useCallStateHooks, ParticipantView, SfuModels } from "@stream-io/video-react-sdk";
import { useSearchParams } from "react-router";
import { useEffect, useState } from "react";
import type { StreamVideoParticipant } from "@stream-io/video-react-sdk";
import Icon from "@/components/Icon";
import { Button } from "@/components/ui/button";
import useModal from "@/components/Modal/useModal";
import { motion } from "framer-motion";

export default function ParticipantFullScreen() {
    const [searchParams] = useSearchParams();
    const participantId = searchParams.get("participantId");
    const { close } = useModal();
    const { useParticipants } = useCallStateHooks();
    const participants = useParticipants();
    const [targetParticipant, setTargetParticipant] = useState<StreamVideoParticipant | undefined>();

    useEffect(() => {
        if (participantId) {
            const p = participants.find((part) => part.userId === participantId);
            setTargetParticipant(p);
        }
    }, [participantId, participants]);

    if (!targetParticipant) {
        return (
            <div className="flex h-[400px] flex-col items-center justify-center gap-4 text-center">
                <div className="rounded-full bg-muted p-4">
                    <Icon src="/icons/off-camera.svg" className="size-8 opacity-50" />
                </div>
                <div>
                    <p className="text-xl font-semibold">Participant Not Found</p>
                    <p className="text-muted-foreground">The student may have left the study session.</p>
                </div>
                <Button onClick={() => close(["modal", "participantId"])} variant="outline">
                    Close Preview
                </Button>
            </div>
        );
    }

    const hasAudio = targetParticipant.publishedTracks?.includes(SfuModels.TrackType.AUDIO);
    const hasVideo = targetParticipant.publishedTracks?.includes(SfuModels.TrackType.VIDEO);

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative aspect-video w-full overflow-hidden rounded-2xl bg-zinc-950 shadow-2xl ring-1 ring-white/10"
        >
            {/* Premium Gradient Overlay */}
            <div className="absolute inset-0 z-10 bg-linear-to-b from-black/40 via-transparent to-black/60 pointer-events-none" />

            {/* Main Video Content */}
            <ParticipantView
                participant={targetParticipant}
                className="h-full w-full object-contain"
                ParticipantViewUI={() => (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-zinc-900">
                        <div className="relative">
                            <motion.div
                                animate={{ scale: [1, 1.1, 1] }}
                                transition={{ duration: 3, repeat: Infinity }}
                                className="absolute inset-0 rounded-full bg-primary/20 blur-2xl"
                            />
                            <img
                                src={targetParticipant.image || `https://getstream.io/random_svg/?id=${targetParticipant.userId}`}
                                alt={targetParticipant.name}
                                className="relative object-cover z-10 size-32 rounded-full border-2 border-white/10 shadow-2xl"
                            />
                        </div>
                        <p className="mt-6 text-xl font-medium text-white/80">Camera is turned off</p>
                    </div>
                )}
            />

            {/* Top Controls Overlay */}
            <div className="absolute top-0 left-0 right-0 z-20 flex items-center justify-between p-6">
                <div className="flex items-center gap-3 rounded-full bg-black/40 px-4 py-2 backdrop-blur-md ring-1 ring-white/20">
                    <div className="relative size-2">
                        <div className="absolute inset-0 animate-ping rounded-full bg-red-500 opacity-75"></div>
                        <div className="relative size-2 rounded-full bg-red-500"></div>
                    </div>
                    <span className="text-xs font-bold tracking-widest text-white uppercase">Live</span>
                </div>

                {/* <Button
                    onClick={() => close(["modal", "participantId"])}
                    variant="ghost"
                    size="icon"
                    className="size-10 rounded-full bg-black/40 text-white backdrop-blur-md hover:bg-white/20 hover:text-white"
                >
                    <Icon src="/icons/close.svg" className="size-5" />
                </Button> */}
            </div>

            {/* Bottom Info Overlay */}
            <div className="absolute bottom-0 left-0 right-0 z-20 flex items-end justify-between p-8">
                <div className="space-y-1">
                    <div className="flex items-center gap-3">
                        <h2 className="text-2xl font-bold text-white drop-shadow-md">
                            {targetParticipant.name || "Anonymous Student"}
                        </h2>
                        <div className="flex items-center gap-2">
                            {hasAudio ? (
                                <div className="rounded-full bg-green-500/20 p-1.5 backdrop-blur-sm">
                                    <Icon src="/icons/mic-on.svg" className="size-4 text-green-400" />
                                </div>
                            ) : (
                                <div className="rounded-full bg-red-500/20 p-1.5 backdrop-blur-sm">
                                    <Icon src="/icons/mic-off.svg" className="size-4 text-red-400" />
                                </div>
                            )}
                        </div>
                    </div>
                    <p className="text-sm font-medium text-white/60">Study Hall Participant • Active Now</p>
                </div>

                {/* Feature Badges */}
                <div className="hidden flex-col items-end gap-2 md:flex">
                    <div className="flex items-center gap-2 rounded-lg bg-white/5 px-3 py-1.5 backdrop-blur-xl ring-1 ring-white/10">
                        <Icon src="/icons/camera.svg" className={hasVideo ? "text-primary size-4" : "size-4 text-white/40"} />
                        <span className="text-[10px] font-bold text-white/80 uppercase tracking-tighter">HD Stream</span>
                    </div>
                </div>
            </div>
        </motion.div>
    );
}
