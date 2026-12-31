import LogoutIcon from "@/assets/svgs/logout.svg?react";
import ProfileIcon from "@/assets/svgs/Profile.svg?react";
import Icon from "@/components/Icon";
import OpenModal from "@/components/Modal/OpenModal";
import useModal from "@/components/Modal/useModal";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { useMediaQuery } from "@/hooks/use-media-query";
import { cn } from "@/lib/utils";
import { useNavigate, useSearchParams } from "react-router";
import { toast } from "sonner";
import EditPersonalInfo from "./EditPersonalInfo";
import PersonalInformation from "./PersonalInformation";

import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useGetMeQuery, useLogoutMutation } from "@/store/api/auth.api";

export default function HeaderAvatar() {
  const { open } = useModal();
  const isMobile = useMediaQuery("(max-width: 768px)");
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const [logout, { isLoading: isLoggingOut }] = useLogoutMutation();
  const pop = searchParams.get("pop");

  const { data: user } = useGetMeQuery();

  const closePopover = () => {
    searchParams.delete("pop");
    setSearchParams(searchParams);
  };

  const handleChange = (open: boolean) => {
    if (!open) {
      // Close the popover by removing the pop query parameter
      closePopover();
    }
  };

  const handleLogout = async () => {
    try {
      await logout(undefined).unwrap();
      toast.success("Logged out successfully");
      closePopover();
      navigate("/", { replace: true });
    } catch (error) {
      const err = error as Error;
      console.error("Logout failed:", err);
      toast.error("Logout failed. Please try again.");
    }
  };

  return (
    <section>
      {isMobile ? (
        <Drawer
          modal={true}
          open={
            pop === "profile" || pop === "profile-info" || pop === "edit-info"
          }
          onOpenChange={handleChange}
        >
          <DrawerTrigger
            onClick={() => open([{ modalId: "pop", openId: "profile" }])}
          >
            <div className="flex cursor-pointer items-center gap-2">
              <Avatar className="border-border size-7 cursor-pointer border lg:size-10">
                <AvatarImage
                  src={user?.avatarUrl}
                  alt={user?.name}
                  className="h-full w-full object-cover"
                />
                <AvatarFallback className="uppercase">
                  {user?.name.slice(0, 2)}
                </AvatarFallback>
              </Avatar>
              <span className="hidden text-sm font-semibold md:block">
                {user?.name}
              </span>
              <Icon
                src="/icons/arrow-down.svg"
                className="hidden size-4 md:block"
              />
            </div>
          </DrawerTrigger>
          {pop === "profile" && (
            <DrawerContent className={cn("bg-card px-4 pb-10")}>
              <DrawerHeader hidden />
              <DrawerTitle hidden />
              <DrawerDescription hidden />

              <DrawerFooter hidden />

              <div className="flex flex-col space-y-2 pt-4">
                <OpenModal query={[{ modalId: "pop", openId: "profile-info" }]}>
                  <div className="bg-text-background hover:bg-text-background/50 hover:text-foreground group dark:bg-input flex cursor-pointer items-center justify-between rounded-md p-2">
                    <span className="flex items-center gap-2">
                      <span className="bg-white-background flex h-9 w-9 items-center justify-center rounded-full p-1 text-xl dark:border">
                        <ProfileIcon className="group-hover:text-foreground" />
                      </span>
                      Profile
                    </span>
                    <Icon
                      src="/icons/arrow-down.svg"
                      className="size-3 -rotate-90 dark:text-white"
                    />
                  </div>
                </OpenModal>
                <button
                  type="button"
                  onClick={handleLogout}
                  disabled={isLoggingOut}
                  className="bg-text-background hover:bg-text-background/50 group dark:bg-input flex cursor-pointer items-center justify-between rounded-md p-2 text-red-500 disabled:cursor-not-allowed"
                >
                  <span className="flex items-center gap-2">
                    <span className="bg-white-background flex h-9 w-9 items-center justify-center rounded-full border border-red-500 p-1 text-xl">
                      <LogoutIcon className="text-red-500" />
                    </span>
                    {isLoggingOut ? "Logging out..." : "Log Out"}
                  </span>
                  <Icon
                    src="/icons/arrow-down.svg"
                    className="size-3 -rotate-90 text-red-500"
                  />
                </button>
              </div>
            </DrawerContent>
          )}

          {pop === "profile-info" && (
            <DrawerContent className={cn("bg-card")}>
              <DrawerHeader hidden />
              <DrawerTitle hidden />
              <DrawerDescription hidden />
              <DrawerFooter hidden />

              <ScrollArea className="h-[500px] px-4">
                <PersonalInformation />
              </ScrollArea>
            </DrawerContent>
          )}

          {pop === "edit-info" && (
            <DrawerContent className={cn("bg-card")}>
              <DrawerHeader hidden />
              <DrawerTitle hidden />
              <DrawerDescription hidden />
              <DrawerFooter hidden />
              <ScrollArea className="h-[500px] px-4">
                <EditPersonalInfo />
              </ScrollArea>
            </DrawerContent>
          )}
        </Drawer>
      ) : (
        <Popover
          open={
            pop === "profile" || pop === "profile-info" || pop === "edit-info"
          }
          onOpenChange={handleChange}
        >
          <PopoverTrigger>
            <OpenModal query={[{ modalId: "pop", openId: "profile" }]}>
              <div className="flex cursor-pointer items-center gap-2">
                <Avatar className="border-border size-7 cursor-pointer border lg:size-10">
                  <AvatarImage
                    src={user?.avatarUrl}
                    alt={user?.name}
                    className="h-full w-full object-cover"
                  />
                  <AvatarFallback className="uppercase">
                    {user?.name.slice(0, 2)}
                  </AvatarFallback>
                </Avatar>
                <span className="hidden text-sm font-semibold md:block">
                  {user?.name}
                </span>
                <Icon
                  src="/icons/arrow-down.svg"
                  className="hidden size-4 md:block"
                />
              </div>
            </OpenModal>
          </PopoverTrigger>

          <PopoverContent
            className={cn(
              "bg-card mt-0.5 flex w-44 max-w-sm flex-col space-y-2 p-1.5",
              {
                "mt-3 w-lg rounded-[26px] border-none p-6 shadow-[0_0_13.1px_0_rgba(0,0,0,0.15)]":
                  pop === "profile-info" || pop === "edit-info",
              },
            )}
            align="end"
          >
            {pop === "profile" && (
              <>
                <OpenModal query={[{ modalId: "pop", openId: "profile-info" }]}>
                  <div className="bg-text-background hover:bg-text-background/50 hover:text-foreground group dark:bg-input flex cursor-pointer items-center justify-between rounded-md p-2">
                    <span className="flex items-center gap-2">
                      <span className="bg-white-background flex h-9 w-9 items-center justify-center rounded-full p-1 text-xl dark:border">
                        <ProfileIcon className="group-hover:text-foreground" />
                      </span>
                      Profile
                    </span>
                    <Icon
                      src="/icons/arrow-down.svg"
                      className="size-3 -rotate-90 dark:text-white"
                    />
                  </div>
                </OpenModal>
                <button
                  type="button"
                  onClick={handleLogout}
                  disabled={isLoggingOut}
                  className="bg-text-background hover:bg-text-background/50 group dark:bg-input flex cursor-pointer items-center justify-between rounded-md p-2 text-red-500 disabled:cursor-not-allowed"
                >
                  <span className="flex items-center gap-2">
                    <span className="bg-white-background flex h-9 w-9 items-center justify-center rounded-full border border-red-500 p-1 text-xl">
                      <LogoutIcon className="text-red-500" />
                    </span>
                    {isLoggingOut ? "Logging out..." : "Log Out"}
                  </span>
                  <Icon
                    src="/icons/arrow-down.svg"
                    className="size-3 -rotate-90 text-red-500"
                  />
                </button>
              </>
            )}
            {pop === "profile-info" && <PersonalInformation />}
            {pop === "edit-info" && <EditPersonalInfo />}
          </PopoverContent>
        </Popover>
      )}
    </section>
  );
}
