import Icon from "@/components/Icon";
import Messages from "@/components/Messages";
import { ModeToggle } from "@/components/ThemeToggle";
import { Link } from "react-router";
import DashboardNabar from "./DashboardNabar";
import HeaderAvatar from "./HeaderAvatar";
import Notification from "./Notification";
import Setting from "./Setting";
import MobileNavbar from "./MobileNavbar";

export function SiteHeader() {
  return (
    <header className="bg-sidebar sticky top-0 z-50 flex w-full items-center py-2 shadow-[rgba(0,_0,_0,_0.16)_0px_1px_4px]">
      <div className="container mx-auto space-y-4 max-lg:px-2">
        <div className="flex h-(--header-height) w-full items-center justify-between gap-2 md:pr-10">
          <Link to="/" className="hidden h-auto w-32 overflow-hidden md:block">
            <Icon
              src="/svgs/dashboard-logo.svg"
              className="text-foreground mx-auto h-full w-full"
            />
          </Link>
          <Link to="/" className="h-auto w-10 overflow-hidden md:hidden">
            <Icon
              src="/icons/logo-icon.svg"
              className="text-foreground mx-auto size-10"
            />
          </Link>
          <div className="hidden flex-1 md:block">
            <DashboardNabar />
          </div>
          <div className="ml-auto flex items-center gap-24">
            <div className="flex items-center gap-2 md:gap-5">
              <ModeToggle />

              <Messages />

              <Notification />
              <Setting />
              <HeaderAvatar />
              <MobileNavbar />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
