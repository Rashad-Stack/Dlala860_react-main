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
import { ScrollArea } from "@/components/ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useMediaQuery } from "@/hooks/use-media-query";
import {
  useNotificationQuery,
  useReadNotificationMutation,
} from "@/store/api/notification.api";
import { formatDateTime } from "@/utils/dateFormate";
import { XIcon } from "lucide-react";
import { useSearchParams } from "react-router";
import AcceptFollow from "./AcceptFollow";
import RejectFollow from "./RejectFollow";

export default function Notification() {
  const { open } = useModal();
  const isMobile = useMediaQuery("(max-width: 768px)");

  const [searchParams, setSearchParams] = useSearchParams();
  const tab = searchParams.get("notification-tab") || "all";
  const modal = searchParams.get("modal");

  const { data } = useNotificationQuery();
  // console.log("from notificaton page", data);

  const { notifications, unreadCount } = data || {};

  const [readNotification] = useReadNotificationMutation();

  const handleChange = (open: boolean) => {
    if (!open) {
      // Close the popover by removing the modal query parameter
      searchParams.delete("modal");
      searchParams.delete("notification-tab");
      setSearchParams(searchParams);
    }
  };

  return isMobile ? (
    <Drawer
      modal={true}
      open={modal === "notification"}
      onOpenChange={handleChange}
    >
      <DrawerTrigger
        className={`bg-card-background border-border relative flex size-4 cursor-pointer items-center justify-center rounded-full border p-3.5 lg:size-10 lg:p-4 ${modal === "notification" ? "bg-primary border-[#9DA3C7]" : ""}`}
        onClick={() => open([{ openId: "notification", modalId: "modal" }])}
      >
        {unreadCount !== null &&
          unreadCount !== undefined &&
          unreadCount > 0 && (
            <span className="bg-primary gird absolute -top-1 -right-1 flex size-4 place-content-center items-center justify-center rounded-full text-xs font-medium text-white">
              {unreadCount}
            </span>
          )}

        <Icon
          src="/svgs/notification.svg"
          className={`text-foreground size-4 lg:size-5 ${modal === "notification" ? "text-white" : ""}`}
        />
      </DrawerTrigger>
      <DrawerContent className="bg-card space-y-6 border-none pb-5 shadow-[0_0_13.1px_0_rgba(0,0,0,0.15)]">
        <DrawerHeader hidden>
          <DrawerTitle hidden />
          <DrawerDescription hidden />
        </DrawerHeader>
        <DrawerFooter hidden />
        <div className="flex items-center justify-between max-md:px-4">
          <h3 className="text-2xl font-semibold">Notifications</h3>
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

        <Tabs defaultValue={"all"} value={tab} className="">
          <TabsList className="space-x-2 bg-transparent max-md:px-4">
            <OpenModal query={[{ modalId: "notification-tab", openId: "all" }]}>
              <TabsTrigger
                value="all"
                className="border-border data-[state=active]:bg-primary dark:data-[state=active]:bg-input data-[state=inactive]:text-primary dark:data-[state=inactive]:border-input cursor-pointer border px-2 py-0.5 data-[state=active]:text-white"
              >
                <span className="text-base font-normal">All</span>
              </TabsTrigger>
            </OpenModal>
            <OpenModal
              query={[
                { modalId: "notification-tab", openId: "follow-requests" },
              ]}
            >
              <TabsTrigger
                value="follow-requests"
                className="border-border data-[state=active]:bg-primary dark:data-[state=active]:bg-input data-[state=inactive]:text-primary dark:data-[state=inactive]:border-input cursor-pointer border px-2 py-1 data-[state=active]:text-white"
              >
                <span>Follow Requests</span>
              </TabsTrigger>
            </OpenModal>
            <Button
              variant={"outline"}
              className="border-border text-primary dark:text-muted-foreground h-7 rounded-md bg-white px-2 py-1 text-base font-normal"
            >
              Read All
            </Button>
          </TabsList>
          <TabsContent value="all">
            <ScrollArea className="h-[35rem] max-md:px-4 max-sm:pb-24">
              {notifications && notifications.length > 0
                ? notifications.map((notification) =>
                    notification.type === "FOLLOW_REQUEST" &&
                    notification.readAt === null &&
                    notification.data?.requester ? (
                      <div
                        key={notification.id}
                        className="dark:bg-input border-border my-3.5 rounded-none border-b p-2.5 dark:rounded-xl dark:border-none"
                      >
                        <div
                          className={`flex justify-between ${notification.readAt === "unread" ? "" : "items-center"} gap-3`}
                        >
                          <div className="flex gap-2">
                            <div className="size-12 overflow-hidden rounded-full">
                              <img
                                src={
                                  notification.data?.requester?.avatarUrl || ""
                                }
                                alt={notification.data?.requester?.name || ""}
                                className="size-full"
                              />
                            </div>
                            <div className="space-y-2">
                              <h4 className="text-sm font-medium">
                                {notification.data?.requester?.name}
                              </h4>
                              <p className="text-muted-foreground text-xs">
                                {notification.body}
                              </p>
                              <div className="flex items-center gap-3">
                                <AcceptFollow
                                  userId={notification.entityId}
                                  notificationId={notification.id}
                                />
                                <RejectFollow
                                  userId={notification.entityId}
                                  notificationId={notification.id}
                                />
                                <Button
                                  variant="outline"
                                  className="text-primary border-border dark:border-card rounded-md px-2 py-1 text-base font-normal dark:bg-transparent dark:text-white"
                                >
                                  Decline
                                </Button>
                              </div>
                            </div>
                          </div>
                          <div
                            className={`flex flex-col items-end text-right ${notification.readAt === "unread" ? "justify-between" : "justify-end"}`}
                          >
                            {notification.readAt === "unread" && (
                              <div className="text-primary bg-primary dark:bg-card size-2 rounded-full" />
                            )}
                            <p className="text-muted-foreground text-xs">
                              {notification.createdAt}
                            </p>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div
                        key={notification.id}
                        className="dark:bg-input border-border my-3.5 rounded-none border-b p-2.5 dark:rounded-xl dark:border-none"
                      >
                        <div className="flex justify-between gap-3 px-2">
                          <div className="flex-1 space-y-1">
                            <h3 className="text-sm font-medium">
                              {notification.title}
                            </h3>
                            <span className="text-muted-foreground text-xs font-normal">
                              {notification.body}
                            </span>
                          </div>
                          <div
                            className={`flex flex-col items-end text-right ${notification.readAt === null ? "justify-between" : "justify-end"}`}
                          >
                            {notification.readAt === null && (
                              <div className="text-primary bg-primary dark:bg-card size-2 rounded-full" />
                            )}
                            <p className="text-muted-foreground text-xs">
                              {notification.createdAt}
                            </p>
                          </div>
                        </div>
                      </div>
                    ),
                  )
                : null}
            </ScrollArea>
          </TabsContent>
          <TabsContent value="follow-requests">
            <ScrollArea className="h-[35rem] max-md:px-4">
              {notifications &&
                notifications.length > 0 &&
                notifications
                  .filter(
                    (notification) =>
                      notification.type === "FOLLOW_REQUEST" &&
                      notification.readAt === null &&
                      notification.data?.requester,
                  )
                  .map((notification, i) => (
                    <div
                      key={i}
                      className="dark:bg-input border-border my-3.5 rounded-none border-b p-2.5 dark:rounded-xl dark:border-none"
                    >
                      <div
                        className={`flex justify-between ${notification.readAt === "unread" ? "" : "items-center"} gap-3`}
                      >
                        <div className="flex gap-2">
                          <div className="size-12 overflow-hidden rounded-full">
                            <img
                              src={
                                notification.data?.requester?.avatarUrl || ""
                              }
                              alt={notification.data?.requester?.name || ""}
                              className="size-full"
                            />
                          </div>
                          <div className="space-y-2">
                            <h4 className="text-sm font-medium">
                              {notification.data?.requester?.name}
                            </h4>
                            <p className="text-muted-foreground text-xs">
                              {notification.body}
                            </p>
                            <div className="flex items-center gap-3">
                              <Button className="rounded-md px-2 py-1 text-base font-normal text-white">
                                Follow Back
                              </Button>
                              <Button
                                variant="outline"
                                className="text-primary border-border dark:border-card rounded-md px-2 py-1 text-base font-normal dark:bg-transparent dark:text-white"
                              >
                                Decline
                              </Button>
                            </div>
                          </div>
                        </div>
                        <div
                          className={`flex flex-col items-end text-right ${notification.readAt === "unread" ? "justify-between" : "justify-end"}`}
                        >
                          {notification.readAt === "unread" && (
                            <div className="text-primary bg-primary dark:bg-card size-2 rounded-full" />
                          )}
                          <p className="text-muted-foreground text-xs">
                            {notification.createdAt}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
            </ScrollArea>
          </TabsContent>
        </Tabs>
      </DrawerContent>
    </Drawer>
  ) : (
    <section>
      <Popover
        modal
        open={modal === "notification"}
        onOpenChange={handleChange}
      >
        <PopoverTrigger>
          <OpenModal query={[{ modalId: "modal", openId: "notification" }]}>
            <div
              className={`border-border bg-card-background relative cursor-pointer rounded-full border p-1.5 lg:p-2 ${modal === "notification" ? "bg-primary border-[#9DA3C7]" : ""}`}
            >
              {unreadCount !== null &&
                unreadCount !== undefined &&
                unreadCount > 0 && (
                  <span className="bg-primary gird absolute -top-1 -right-1 flex size-4 place-content-center items-center justify-center rounded-full text-xs font-medium text-white">
                    {unreadCount}
                  </span>
                )}
              <Icon
                src="/svgs/notification.svg"
                className={`text-foreground size-4 lg:size-5 ${modal === "notification" ? "text-white" : ""}`}
              />
            </div>
          </OpenModal>
        </PopoverTrigger>
        <PopoverContent
          align="end"
          className="bg-card mt-4 w-[28.125rem] space-y-2 rounded-[20px] border-none p-6 px-4 py-2.5 shadow-[0_0_13.1px_0_rgba(0,0,0,0.15)]"
        >
          <div className="flex items-center justify-between">
            <h3 className="text-2xl font-semibold">Notifications</h3>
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

          <Tabs defaultValue={"all"} value={tab} className="">
            <TabsList className="space-x-2 bg-transparent">
              <OpenModal
                query={[{ modalId: "notification-tab", openId: "all" }]}
              >
                <TabsTrigger
                  value="all"
                  className="border-border data-[state=active]:bg-primary dark:data-[state=active]:bg-input data-[state=inactive]:text-primary dark:data-[state=inactive]:border-input cursor-pointer border px-2 py-0.5 data-[state=active]:text-white"
                >
                  <span className="text-base font-normal">All</span>
                </TabsTrigger>
              </OpenModal>
              <OpenModal
                query={[
                  { modalId: "notification-tab", openId: "follow-requests" },
                ]}
              >
                <TabsTrigger
                  value="follow-requests"
                  className="border-border data-[state=active]:bg-primary dark:data-[state=active]:bg-input data-[state=inactive]:text-primary dark:data-[state=inactive]:border-input cursor-pointer border px-2 py-1 data-[state=active]:text-white"
                >
                  <span>Follow Requests</span>
                </TabsTrigger>
              </OpenModal>
              {/* <Button
                variant={"outline"}
                className="border-border text-primary dark:text-muted-foreground h-7 rounded-md bg-white px-2 py-1 text-base font-normal"
              >
                Read All
              </Button> */}
            </TabsList>
            <TabsContent value="all">
              <ScrollArea className="h-[35rem]">
                {notifications && notifications.length > 0
                  ? notifications.map((notification) =>
                      notification.type === "FOLLOW_REQUEST" &&
                      notification.readAt === null &&
                      notification.data?.requester ? (
                        <div
                          key={notification.id}
                          className="dark:bg-input border-border my-3.5 rounded-none border-b p-2.5 dark:rounded-xl dark:border-none"
                        >
                          <div
                            className={`flex justify-between ${notification.readAt === "unread" ? "" : "items-center"} gap-3`}
                          >
                            <div className="flex gap-2">
                              <div className="size-12 overflow-hidden rounded-full">
                                <img
                                  src={
                                    notification.data?.requester?.avatarUrl ||
                                    ""
                                  }
                                  alt={notification.data?.requester?.name || ""}
                                  className="size-full"
                                />
                              </div>
                              <div className="space-y-2">
                                <h4 className="text-sm font-medium">
                                  {notification.data?.requester?.name}
                                </h4>
                                <p className="text-muted-foreground text-xs">
                                  {notification.body}
                                </p>
                                <div className="flex items-center gap-3">
                                  <AcceptFollow
                                    userId={notification.entityId}
                                    notificationId={notification.id}
                                  />
                                  <RejectFollow
                                    userId={notification.entityId}
                                    notificationId={notification.id}
                                  />
                                </div>
                              </div>
                            </div>
                            <div
                              className={`flex flex-col items-end text-right ${notification.readAt === null ? "justify-between" : "justify-end"}`}
                            >
                              {notification.readAt === null && (
                                <div className="text-primary bg-primary dark:bg-card size-2 rounded-full" />
                              )}
                              <p className="text-muted-foreground text-xs">
                                {formatDateTime(notification.createdAt)}
                              </p>
                            </div>
                          </div>
                        </div>
                      ) : (
                        <div
                          key={notification.id}
                          className="dark:bg-input border-border my-3.5 rounded-none border-b p-2.5 dark:rounded-xl dark:border-none"
                          onClick={() =>
                            readNotification({ id: notification.id })
                          }
                        >
                          <div className="flex justify-between gap-3 px-2">
                            <div className="flex-1 space-y-1">
                              <h3 className="text-sm font-medium">
                                {notification.title}
                              </h3>
                              <span className="text-muted-foreground text-xs font-normal">
                                {notification.body}
                              </span>
                            </div>
                            <div
                              className={`flex flex-col items-end text-right ${notification.readAt === null ? "justify-between" : "justify-end"}`}
                            >
                              {notification.readAt === null && (
                                <div className="text-primary bg-primary dark:bg-card size-2 rounded-full" />
                              )}
                              <p className="text-muted-foreground text-xs">
                                {formatDateTime(notification.createdAt)}
                              </p>
                            </div>
                          </div>
                        </div>
                      ),
                    )
                  : null}
              </ScrollArea>
            </TabsContent>
            <TabsContent value="follow-requests">
              <ScrollArea className="h-[35rem]">
                {notifications && notifications.length > 0
                  ? notifications
                      .filter(
                        (item) =>
                          item.type === "FOLLOW_REQUEST" &&
                          item.readAt === null &&
                          item.data?.requester,
                      )
                      .map((notification) => (
                        <div
                          key={notification.id}
                          className="dark:bg-input border-border my-3.5 rounded-none border-b p-2.5 dark:rounded-xl dark:border-none"
                        >
                          <div
                            key={notification.id}
                            className="dark:bg-input border-border my-3.5 rounded-none border-b p-2.5 dark:rounded-xl dark:border-none"
                          >
                            <div
                              className={`flex justify-between ${notification.readAt === "unread" ? "" : "items-center"} gap-3`}
                            >
                              <div className="flex gap-2">
                                <div className="size-12 overflow-hidden rounded-full">
                                  <img
                                    src={
                                      notification.data?.requester?.avatarUrl ||
                                      ""
                                    }
                                    alt={
                                      notification.data?.requester?.name || ""
                                    }
                                    className="size-full"
                                  />
                                </div>
                                <div className="space-y-2">
                                  <h4 className="text-sm font-medium">
                                    {notification.data?.requester?.name}
                                  </h4>
                                  <p className="text-muted-foreground text-xs">
                                    {notification.body}
                                  </p>
                                  <div className="flex items-center gap-3">
                                    <Button className="rounded-md px-2 py-1 text-base font-normal text-white">
                                      Follow Back
                                    </Button>
                                    <Button
                                      variant="outline"
                                      className="text-primary border-border dark:border-card rounded-md px-2 py-1 text-base font-normal dark:bg-transparent dark:text-white"
                                    >
                                      Decline
                                    </Button>
                                  </div>
                                </div>
                              </div>
                              <div
                                className={`flex flex-col items-end text-right ${notification.readAt === "unread" ? "justify-between" : "justify-end"}`}
                              >
                                {notification.readAt === "unread" && (
                                  <div className="text-primary bg-primary dark:bg-card size-2 rounded-full" />
                                )}
                                <p className="text-muted-foreground text-xs">
                                  {notification.createdAt}
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))
                  : null}
              </ScrollArea>
            </TabsContent>
          </Tabs>

          {/* <DropdownMenuSeparator /> */}

          {/* <DropdownMenuSeparator /> */}
        </PopoverContent>
      </Popover>
    </section>
  );
}
