import Icon from "@/components/Icon";
import OpenModal from "@/components/Modal/OpenModal";
import useModal from "@/components/Modal/useModal";
import { Button } from "@/components/ui/button";
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useMediaQuery } from "@/hooks/use-media-query";
import { XIcon } from "lucide-react";
import { useSearchParams } from "react-router";
import AccountControl from "./AccountControl";
import BlockUsers from "./BlockUsers";
import MyFriends from "./MyFriends";
import NotificationSetting from "./NotificationSetting";
import PasswordChangeForm from "./PasswordChangeForm";

export default function Setting() {
  const { open } = useModal();
  const isMobile = useMediaQuery("(max-width: 768px)");

  const [searchParams, setSearchParams] = useSearchParams();
  const tab = searchParams.get("setting-tab") || "notification";
  const settingPopover = searchParams.get("setting-popover");
  const handleChange = (open: boolean) => {
    if (!open) {
      // Close the popover by removing the modal query parameter
      searchParams.delete("setting-popover");
      searchParams.delete("setting-tab");
      setSearchParams(searchParams);
    }
  };

  return (
    <section>
      {isMobile ? (
        <Drawer
          modal={true}
          open={
            settingPopover === "setting" ||
            settingPopover === "block-user" ||
            settingPopover === "my-friends"
          }
          onOpenChange={handleChange}
        >
          <DrawerTrigger
            onClick={() =>
              open([{ modalId: "setting-popover", openId: "setting" }])
            }
          >
            <div
              className={`border-border bg-card-background cursor-pointer rounded-full border p-1.5 lg:p-2 ${settingPopover === "setting" ||
                  settingPopover === "block-user" ||
                  settingPopover === "my-friends"
                  ? "bg-primary border-[#9DA3C7]"
                  : ""
                }`}
            >
              <Icon
                src="/svgs/setting.svg"
                className={`text-foreground size-4  lg:size-5 ${settingPopover === "setting" ||
                    settingPopover === "block-user" ||
                    settingPopover === "my-friends"
                    ? "text-white"
                    : ""
                  }`}
              />
            </div>
          </DrawerTrigger>
          <DrawerContent className="bg-card space-y-6 border-none px-4 pb-5 shadow-[0_0_13.1px_0_rgba(0,0,0,0.15)]">
            <DrawerHeader hidden>
              <DrawerTitle hidden />
              <DrawerDescription hidden />
            </DrawerHeader>
            <DrawerFooter hidden />

            {settingPopover === "setting" && (
              <>
                <div className="flex items-center justify-between">
                  <h3 className="text-2xl font-semibold">Settings</h3>
                  <Button
                    onClick={() => handleChange(false)}
                    className="dark:bg-input border-border group dark:hover:bg-card dark:border-input !h-7 cursor-pointer rounded-full border bg-[#F4F5F7] !p-1.5"
                  >
                    <XIcon
                      className="text-foreground group-hover:text-white"
                      strokeWidth={2.5}
                    />
                  </Button>
                </div>

                <Tabs defaultValue={"notification"} value={tab}>
                  <TabsList className="bg-primary/20 dark:bg-dashboard-navbar-background mx-auto my-4 flex h-12 w-full gap-2 rounded-md p-1">
                    <TabsTrigger
                      value="notification"
                      className="bg-border data-[state=active]:bg-primary dark:data-[state=active]:bg-input min-w-0 flex-1 cursor-pointer px-2 py-2 data-[state=active]:text-white dark:data-[state=inactive]:bg-[#7178a0]"
                      onClick={() =>
                        open([
                          { modalId: "setting-tab", openId: "notification" },
                        ])
                      }
                    >
                      <span className="truncate text-sm font-normal">
                        Notifications
                      </span>
                    </TabsTrigger>

                    <TabsTrigger
                      value="security-privacy"
                      className="bg-border data-[state=active]:bg-primary dark:data-[state=active]:bg-input min-w-0 flex-1 cursor-pointer px-2 py-2 data-[state=active]:text-white dark:data-[state=inactive]:bg-[#7178a0]"
                      onClick={() =>
                        open([
                          {
                            modalId: "setting-tab",
                            openId: "security-privacy",
                          },
                        ])
                      }
                    >
                      <span className="truncate text-xs">
                        Security & Privacy
                      </span>
                    </TabsTrigger>

                    <TabsTrigger
                      value="account-control"
                      className="bg-border data-[state=active]:bg-primary dark:data-[state=active]:bg-input min-w-0 flex-1 cursor-pointer px-2 py-2 data-[state=active]:text-white dark:data-[state=inactive]:bg-[#7178a0]"
                      onClick={() =>
                        open([
                          {
                            modalId: "setting-tab",
                            openId: "account-control",
                          },
                        ])
                      }
                    >
                      <span className="truncate text-xs">Account Control</span>
                    </TabsTrigger>
                  </TabsList>
                  {tab === "notification" && (
                    <TabsContent value="notification" className="min-h-[25rem]">
                      <NotificationSetting />
                    </TabsContent>
                  )}
                  {tab === "security-privacy" && (
                    <TabsContent
                      value="security-privacy"
                      className="min-h-[25rem]"
                    >
                      <PasswordChangeForm />
                    </TabsContent>
                  )}
                  {tab === "account-control" && (
                    <TabsContent
                      value="account-control"
                      className="min-h-[30rem]"
                    >
                      <AccountControl />
                    </TabsContent>
                  )}
                </Tabs>
              </>
            )}

            {settingPopover === "block-user" && <BlockUsers />}
            {settingPopover === "my-friends" && <MyFriends />}
          </DrawerContent>
        </Drawer>
      ) : (
        <Popover
          modal
          open={
            settingPopover === "setting" ||
            settingPopover === "block-user" ||
            settingPopover === "my-friends"
          }
          onOpenChange={handleChange}
        >
          <PopoverTrigger>
            <OpenModal
              query={[{ modalId: "setting-popover", openId: "setting" }]}
            >
              <div
                className={`border-border bg-card-background cursor-pointer rounded-full border p-1.5 lg:p-2 ${settingPopover === "setting" ||
                    settingPopover === "block-user" ||
                    settingPopover === "my-friends"
                    ? "bg-primary border-[#9DA3C7]"
                    : ""
                  }`}
              >
                <Icon
                  src="/svgs/setting.svg"
                  className={`text-foreground size-4 lg:size-5 ${settingPopover === "setting" ||
                      settingPopover === "block-user" ||
                      settingPopover === "my-friends"
                      ? "text-white"
                      : ""
                    }`}
                />
              </div>
            </OpenModal>
          </PopoverTrigger>
          {settingPopover === "setting" && (
            <PopoverContent
              align="end"
              className="bg-card mt-4 min-w-lg space-y-2 rounded-[20px] border-none p-6 px-4 py-2.5 shadow-[0_0_13.1px_0_rgba(0,0,0,0.15)]"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-2xl font-semibold">Settings</h3>
                <Button
                  onClick={() => handleChange(false)}
                  className="dark:bg-input border-border group dark:hover:bg-card dark:border-input !h-7 cursor-pointer rounded-full border bg-[#F4F5F7] !p-1.5"
                >
                  <XIcon
                    className="text-foreground group-hover:text-white"
                    strokeWidth={2.5}
                  />
                </Button>
              </div>

              <Tabs defaultValue={"notification"} value={tab}>
                <TabsList className="bg-primary/20 dark:bg-dashboard-navbar-background mx-auto my-4 flex h-12 w-full gap-2 rounded-md p-1">
                  <TabsTrigger
                    value="notification"
                    className="bg-border data-[state=active]:bg-primary dark:data-[state=active]:bg-input min-w-0 flex-1 cursor-pointer px-2 py-2 data-[state=active]:text-white dark:data-[state=inactive]:bg-[#7178a0]"
                    onClick={() =>
                      open([{ modalId: "setting-tab", openId: "notification" }])
                    }
                  >
                    <span className="truncate text-sm font-normal">
                      Notifications
                    </span>
                  </TabsTrigger>

                  <TabsTrigger
                    value="security-privacy"
                    className="bg-border data-[state=active]:bg-primary dark:data-[state=active]:bg-input min-w-0 flex-1 cursor-pointer px-2 py-2 data-[state=active]:text-white dark:data-[state=inactive]:bg-[#7178a0]"
                    onClick={() =>
                      open([
                        {
                          modalId: "setting-tab",
                          openId: "security-privacy",
                        },
                      ])
                    }
                  >
                    <span className="truncate text-xs">Security & Privacy</span>
                  </TabsTrigger>

                  <TabsTrigger
                    value="account-control"
                    className="bg-border data-[state=active]:bg-primary dark:data-[state=active]:bg-input min-w-0 flex-1 cursor-pointer px-2 py-2 data-[state=active]:text-white dark:data-[state=inactive]:bg-[#7178a0]"
                    onClick={() =>
                      open([
                        {
                          modalId: "setting-tab",
                          openId: "account-control",
                        },
                      ])
                    }
                  >
                    <span className="truncate text-xs">Account Control</span>
                  </TabsTrigger>
                </TabsList>
                {tab === "notification" && (
                  <TabsContent value="notification" className="min-h-[25rem]">
                    <NotificationSetting />
                  </TabsContent>
                )}
                {tab === "security-privacy" && (
                  <TabsContent
                    value="security-privacy"
                    className="min-h-[25rem]"
                  >
                    <PasswordChangeForm />
                  </TabsContent>
                )}
                {tab === "account-control" && (
                  <TabsContent
                    value="account-control"
                    className="min-h-[30rem]"
                  >
                    <AccountControl />
                  </TabsContent>
                )}
              </Tabs>
            </PopoverContent>
          )}
          {settingPopover === "block-user" && (
            <PopoverContent
              align="end"
              className="bg-card mt-4 min-w-2xl space-y-2 rounded-[20px] border-none p-6 px-4 py-2.5 shadow-[0_0_13.1px_0_rgba(0,0,0,0.15)]"
            >
              <BlockUsers />
            </PopoverContent>
          )}
          {settingPopover === "my-friends" && (
            <PopoverContent
              align="end"
              className="bg-card mt-4 min-w-2xl space-y-2 rounded-[20px] border-none p-6 px-4 py-2.5 shadow-[0_0_13.1px_0_rgba(0,0,0,0.15)]"
            >
              <MyFriends />
            </PopoverContent>
          )}
        </Popover>
      )}
    </section>
  );
}
