import Icon from "@/components/Icon";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Menu } from "lucide-react";
import { Link, NavLink } from "react-router";
import { useState } from "react";

export default function MobileNavbar() {
  const [isOpen, setIsOpen] = useState(false);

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

  const handleNavClick = () => {
    setIsOpen(false);
  };

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger>
        <Menu className="cursor-pointer md:hidden" />
      </SheetTrigger>
      <SheetContent className="w-full">
        <SheetHeader>
          <Link to="/" className="h-auto w-10 overflow-hidden">
            <Icon
              src="/icons/logo-icon.svg"
              className="text-foreground mx-auto size-10"
            />
          </Link>
        </SheetHeader>
        <nav className="mt-8">
          <div className="flex flex-col gap-4">
            {navItems.map((item) => (
              <NavLink
                key={item.name}
                to={item.href}
                onClick={handleNavClick}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-lg p-3 text-base font-normal transition-colors ${
                    isActive
                      ? "text-foreground bg-white-background border-border border dark:border-none"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                  }`
                }
              >
                {() => (
                  <>
                    <Icon src={item.imgLink} className="size-5 text-current" />
                    <span>{item.name}</span>
                  </>
                )}
              </NavLink>
            ))}
          </div>
        </nav>
      </SheetContent>
    </Sheet>
  );
}
