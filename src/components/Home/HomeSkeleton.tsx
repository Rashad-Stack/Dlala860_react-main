import { Skeleton } from "@/components/ui/skeleton";

export default function HomeSkeleton() {
    return (
        <div className="flex min-h-screen flex-col bg-landing-background p-4 space-y-20">
            {/* Banner Skeleton */}
            <div className="container mx-auto max-w-3xl space-y-8 pt-16 text-center">
                <Skeleton className="h-12 w-3/4 mx-auto" />
                <Skeleton className="h-20 w-full mx-auto" />
                <div className="flex justify-center gap-4">
                    <Skeleton className="h-10 w-32" />
                    <Skeleton className="h-10 w-32" />
                </div>
                <Skeleton className="h-[400px] w-full rounded-2xl mt-12" />
            </div>

            {/* About Section Skeleton */}
            <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                <div className="space-y-6">
                    <Skeleton className="h-8 w-1/4" />
                    <Skeleton className="h-10 w-1/2" />
                    <Skeleton className="h-32 w-full" />
                </div>
                <Skeleton className="h-[350px] w-full rounded-xl" />
            </div>

            {/* Grid/How It Works Skeleton */}
            <div className="container mx-auto space-y-12">
                <Skeleton className="h-10 w-1/3 mx-auto" />
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {[1, 2, 3].map((i) => (
                        <div key={i} className="space-y-4 p-6 border rounded-xl">
                            <Skeleton className="h-12 w-12 rounded-full" />
                            <Skeleton className="h-6 w-1/2" />
                            <Skeleton className="h-20 w-full" />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
