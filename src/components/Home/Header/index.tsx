import assets from "@/assets";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Skeleton } from "@/components/ui/skeleton";
import { useGetMeQuery, useLogoutMutation } from "@/store/api/auth.api";
import { LogOut, LayoutDashboard, Menu, XIcon } from "lucide-react";
import { useRef } from "react";
import { Link } from "react-router";

export default function Header() {
  const sheetCloseRef = useRef<HTMLButtonElement | null>(null);
  const { data: user, isLoading } = useGetMeQuery();
  const [logoutMutation] = useLogoutMutation();

  const handleLogout = async () => {
    try {
      await logoutMutation().unwrap();
      window.location.href = "/";
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  // console.log("User API data are get-", user);
  // Define the navigation items
  const navItems = [
    { name: "Home", href: "/" },
    { name: "About", href: "#about" },
    { name: "How It Works", href: "#how-it-works" },
    { name: "Pricing", href: "#pricing" },
    { name: "Rules", href: "#rules" },
    { name: "FAQ", href: "#faq" },
  ];

  return (
    <nav className="bg-landing-background pt-8">
      <div className="container mx-auto hidden items-center justify-between lg:flex lg:max-w-7xl">
        <div className="flex w-52 items-center gap-10">
          <Link to="/">
            <img src="/svgs/logo.svg" alt="Logo" className="w-38" />
          </Link>
        </div>

        <div className="hidden space-x-8 md:flex">
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="relative text-xl font-medium text-[#c8cff5] after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-0 after:bg-white after:transition-all after:duration-300 hover:text-white hover:after:left-0 hover:after:w-full"
              onClick={(e) => {
                if (item.href.startsWith("#")) {
                  e.preventDefault();
                  const el = document.querySelector(item.href);
                  if (el) {
                    el.scrollIntoView({ behavior: "smooth" });
                  }
                }
              }}
            >
              {item.name}
            </a>
          ))}
        </div>

        {isLoading && <Skeleton className="size-8 rounded-full" />}

        {!isLoading && !user && (
          <ul className="flex items-center gap-8 font-semibold">
            <li>
              <Link
                to="/?modal=login"
                className="hover:text-foreground px-6 py-2 duration-300 ease-in-out hover:rounded-md hover:bg-white"
              >
                Login
              </Link>
            </li>
            <li>
              <Link
                to="/?modal=signup"
                className="text-foreground rounded-md bg-white px-6 py-2 dark:text-black"
              >
                Sign Up
              </Link>
            </li>
          </ul>
        )}
        {!isLoading && user && (
          <Popover>
            <PopoverTrigger asChild>
              <div className="flex cursor-pointer items-center gap-2">
                <Avatar className="size-8 border border-border cursor-pointer">
                  <AvatarImage
                    src={user.avatarUrl || assets.image.DefaultPlaceholder}
                    alt={user.name || "user avatar"}
                    className="h-full w-full object-cover"
                  />
                  <AvatarFallback className="uppercase bg-primary text-primary-foreground">
                    {user.name?.slice(0, 2) || "U"}
                  </AvatarFallback>
                </Avatar>
              </div>
            </PopoverTrigger>
            <PopoverContent className="w-48 p-2" align="end">
              <div className="flex flex-col space-y-1">
                <Link
                  to="/dashboard"
                  className="flex items-center gap-2 rounded-md px-3 py-2 text-sm hover:text-white hover:bg-accent transition-colors"
                >
                  <svg
                    className="size-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
                    />
                  </svg>
                  Dashboard
                </Link>
                <hr className="my-1" />
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-2 rounded-md px-3 py-2 text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-950/20 transition-colors w-full text-left"
                >
                  <LogOut className="size-4" />
                  Sign Out
                </button>
              </div>
            </PopoverContent>
          </Popover>
        )}
      </div>

      {/* mobile navigation */}
      <div className="container mx-auto px-4 lg:hidden">
        <div className="">
          <Sheet>
            <SheetTrigger asChild>
              <div className="flex w-full items-center justify-between">
                <Link to="/">
                  <img src="/svgs/logo.svg" alt="Logo" />
                </Link>
                <Button variant="ghost" className="p-0 px-0">
                  <Menu className="h-7 w-7 text-white" />
                </Button>
              </div>
            </SheetTrigger>

            <SheetContent side="left" className="w-full bg-[#1a2135] pt-12">
              <SheetClose asChild>
                <Button
                  variant="ghost"
                  className="absolute top-1 right-1 p-0 px-0"
                >
                  <XIcon className="z-10 h-7 w-7 text-white" />
                </Button>
              </SheetClose>
              <div className="flex flex-col items-start gap-y-4">
                {/* Hidden SheetClose button for programmatic close */}
                <SheetClose asChild>
                  <button
                    ref={sheetCloseRef}
                    style={{ display: "none" }}
                    aria-hidden="true"
                    tabIndex={-1}
                  ></button>
                </SheetClose>
                {navItems.map((item) => (
                  <a
                    key={item.name}
                    href={item.href}
                    className="block w-full text-left text-lg font-medium text-[#c8cff5] hover:text-white"
                    onClick={(e) => {
                      if (item.href.startsWith("#")) {
                        const el = document.querySelector(item.href);
                        if (el) {
                          e.preventDefault();
                          el.scrollIntoView({ behavior: "smooth" });
                          // Programmatically close the sheet
                          if (sheetCloseRef.current) {
                            sheetCloseRef.current.click();
                          }
                        }
                      }
                    }}
                  >
                    <Button
                      variant="ghost"
                      className="w-full justify-start text-left text-lg font-medium text-white"
                    >
                      {item.name}
                    </Button>
                  </a>
                ))}
              </div>
              {/* Auth section for mobile */}
              <div className="mt-6 w-full border-t border-white/10 pt-6">
                {isLoading ? (
                  <div className="space-y-4">
                    <Skeleton className="h-10 w-full rounded-md bg-white/5" />
                    <Skeleton className="h-10 w-full rounded-md bg-white/5" />
                  </div>
                ) : !user ? (
                  <div className="flex flex-col gap-4 px-4">
                    <Link
                      to="/?modal=login"
                      className="w-full"
                      onClick={() => sheetCloseRef.current?.click()}
                    >
                      <Button
                        variant="outline"
                        className="w-full border-white/20 bg-transparent text-white hover:bg-white/10 hover:text-white"
                      >
                        Login
                      </Button>
                    </Link>
                    <Link
                      to="/?modal=signup"
                      className="w-full"
                      onClick={() => sheetCloseRef.current?.click()}
                    >
                      <Button className="w-full bg-white text-black hover:bg-white/90">
                        Sign Up
                      </Button>
                    </Link>
                  </div>
                ) : (
                  <div className="flex flex-col gap-2">
                    <div className="mb-4 flex items-center gap-3 rounded-xl bg-white/5 p-3">
                      <Avatar className="size-12 border border-white/10">
                        <AvatarImage
                          src={
                            user.avatarUrl || assets.image.DefaultPlaceholder
                          }
                          alt={user.name || "user avatar"}
                        />
                        <AvatarFallback className="bg-primary text-primary-foreground">
                          {user.name?.slice(0, 2) || "U"}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex flex-col overflow-hidden">
                        <span className="truncate text-base font-semibold text-white">
                          {user.name}
                        </span>
                        <span className="truncate text-sm text-white/50">
                          {user.email}
                        </span>
                      </div>
                    </div>

                    <Link
                      to="/dashboard"
                      className="w-full"
                      onClick={() => sheetCloseRef.current?.click()}
                    >
                      <Button
                        variant="ghost"
                        className="w-full justify-start gap-3 rounded-lg text-lg font-medium text-white hover:bg-white/10"
                      >
                        <LayoutDashboard className="size-5" />
                        Dashboard
                      </Button>
                    </Link>

                    <Button
                      variant="ghost"
                      className="w-full justify-start gap-3 rounded-lg text-lg font-medium text-red-500 hover:bg-red-500/10 hover:text-red-500"
                      onClick={handleLogout}
                    >
                      <LogOut className="size-5" />
                      Sign Out
                    </Button>
                  </div>
                )}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
}
