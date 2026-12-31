import Icon from "@/components/Icon";
import { NavLink } from "react-router";

export default function DashboardNabar() {
  const navItems = [
    { name: "Dashboard", href: "/dashboard/home", imgLink: "/svgs/home.svg" },
    { name: "Rooms", href: "/dashboard/rooms", imgLink: "/svgs/room.svg" },
    {
      name: "Progress",
      href: "/dashboard/progress",
      imgLink: "/svgs/progress.svg",
    },
    {
      name: "Leaderboard",
      href: "/dashboard/leaderboard",
      imgLink: "/svgs/leaderboard.svg",
    },
    {
      name: "AI Coach",
      href: "/dashboard/ai-coach",
      imgLink: "/svgs/ai-coach.svg",
    },
  ];

  return (
    <nav>
      <div className="flex justify-center">
        <div className="bg-dashboard-navbar-background border-border flex items-center gap-2 lg:gap-6 rounded-full border p-1 dark:border-none">
          {navItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.href}
              className={({ isActive }) =>
                `flex items-center gap-1 lg:gap-2 text-sm font-normal ${isActive
                  ? "text-foreground bg-white-background border-border rounded-full border px-2 lg:px-3.5 py-[7px] dark:border-none"
                  : "text-muted-foreground px-2 lg:px-3.5 py-1.5"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <Icon
                      src={item.imgLink}
                      className="text-foreground size-5"
                    />
                  )}
                  <span>{item.name}</span>
                </>
              )}
            </NavLink>
          ))}
        </div>
      </div>
    </nav>
  );
}
