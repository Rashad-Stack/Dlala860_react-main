import ReportCards from "./_components/ReportCards";
import OnlineFriends from "./_components/OnlineFriends";
import TopPerformers from "./_components/TopPerformers";
import FeaturedRooms from "./_components/FeaturedRooms";
import { useGetMeQuery } from "@/store/api/auth.api";

export default function DashboardIndex() {
  const { data: user } = useGetMeQuery();
  return (
    <section className="container mx-auto min-h-screen space-y-4 max-lg:px-2">
      <div className="mb-10 space-y-2">
        <h1 className="text-foreground text-2xl font-bold">
          Welcome Back, {user?.name}
        </h1>
        <p className="text-foreground text-lg font-normal">
          Stay motivated and on track with your learning goals in your personal
          study hub.
        </p>
      </div>
      <ReportCards />
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
        {/* Featured Rooms - Main content, comes first on mobile/tablet */}
        <div className="bg-card text-card-foreground rounded-md p-6 md:col-span-2 lg:col-span-2 lg:order-2 md:min-h-[300px] lg:min-h-[500px]">
          <FeaturedRooms />
        </div>

        {/* Friends on study hall */}
        <div className="bg-card text-card-foreground rounded-md p-6 md:col-span-1 lg:col-span-1 lg:order-1 md:min-h-[300px] lg:min-h-[500px]">
          <OnlineFriends />
        </div>

        {/* Top Performers */}
        <div className="bg-card text-card-foreground rounded-md p-6 md:col-span-1 lg:col-span-1 lg:order-3 md:min-h-[300px] lg:min-h-[500px]">
          <TopPerformers />
        </div>
      </div>
    </section>
  );
}
