import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export default function RoomCardSkelton({ isMyRoom }: { isMyRoom?: boolean }) {
  return (
    <Card className="rounded-xl border-none py-6">
      <CardHeader>
        <div className="mb-1 flex items-center justify-between gap-2">
          <CardTitle className="text-xl font-medium">
            <Skeleton className="h-6 w-32" />
          </CardTitle>
          {isMyRoom && <Skeleton className="h-6 w-6" />}
        </div>

        <CardDescription className="text-muted-foreground text-sm">
          <Skeleton className="h-4 w-48" />
        </CardDescription>

        <div className="mt-2 flex items-center gap-2">
          <Skeleton className="h-5 w-20" />

          <Skeleton className="h-5 w-28" />
        </div>
      </CardHeader>
      <CardContent>
        <Skeleton className="mb-2 h-4 w-full" />
      </CardContent>

      <CardFooter className="mt-auto flex flex-col items-start gap-4">
        <div className="flex items-center gap-4">
          <div className="*:data-[slot=avatar]:ring-background flex -space-x-2 *:data-[slot=avatar]:ring-2 *:data-[slot=avatar]:ring-offset-0">
            {Array.from({ length: 6 }).map((_, index) => (
              <Skeleton key={index} className="h-8 w-8 rounded-full" />
            ))}
          </div>

          <Skeleton className="h-5 w-20" />
        </div>
        <Skeleton className="h-10 w-32" />
      </CardFooter>
    </Card>
  );
}
