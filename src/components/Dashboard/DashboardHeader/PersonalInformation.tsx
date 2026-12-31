import Icon from "@/components/Icon";
import OpenModal from "@/components/Modal/OpenModal";
import { Button } from "@/components/ui/button";
import { formatDateToReadable, formatNumber } from "@/lib/utils";
import { useGetMeQuery } from "@/store/api/auth.api";
import { XIcon } from "lucide-react";
import { useSearchParams } from "react-router";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export default function PersonalInformation() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { data: user } = useGetMeQuery();

  const handleChange = (open: boolean) => {
    if (!open) {
      // Close the popover by removing the pop query parameter
      searchParams.delete("pop");
      setSearchParams(searchParams);
    }
  };

  return (
    <div className="max-md:pb-2">
      <div className="flex w-full items-center justify-between">
        <h3 className="text-2xl font-medium">Personal Information</h3>
        <Button
          onClick={() => handleChange(false)}
          className="dark:bg-input !border-border group dark:hover:bg-card dark:border-input !h-7 cursor-pointer rounded-full border bg-[#F4F5F7] !p-1.5"
        >
          <XIcon
            className="text-foreground group-hover:text-white"
            strokeWidth={2.5}
          />
        </Button>
      </div>

      <div>
        <div className="border-border mx-auto mt-6 h-[136px] w-[136px] overflow-hidden rounded-full border-3">
          <Avatar className="size-full">
            <AvatarImage src={user?.avatarUrl} className="object-cover" />
            <AvatarFallback className="uppercase">
              {user?.name?.slice(0, 2)}
            </AvatarFallback>
          </Avatar>
        </div>
        <div className="my-6 space-y-2.5 text-center">
          <div className="flex items-center justify-center gap-2">
            <h2 className="text-xl font-bold">{user?.name}</h2>
            {user?.countryFlag && (
              <img
                src={user?.countryFlag}
                alt={user?.country}
                className="h-[20px] w-[27px]"
              />
            )}
          </div>
          {user?.studyField && (
            <p className="dark:bg-input mx-auto w-fit rounded-xl border border-[#ADDBFF] bg-[#EDF7FF] px-1.5 py-1 text-[10px]">
              {user?.studyField}
            </p>
          )}
          <p className="text-xs font-normal">
            Date of Birth:{" "}
            {user?.dateOfBirth
              ? formatDateToReadable(user?.dateOfBirth)
              : "N/A"}
          </p>
          <p className="text-xs font-normal">
            Joining Date:{" "}
            {user?.createdAt ? formatDateToReadable(user?.createdAt) : "N/A"}
          </p>
        </div>
        <OpenModal
          query={[{ modalId: "pop", openId: "edit-info" }]}
          className="bg-primary dark:bg-input mx-auto mb-6 flex w-fit cursor-pointer items-center gap-2 rounded-full p-2.5 text-white"
        >
          <Icon src="/icons/pencil.svg" className="size-5" />
          <span className="text-sm font-semibold">Edit Info</span>
        </OpenModal>
        <div className="flex items-center justify-center gap-6">
          <div className="dark:bg-input grid size-32 place-content-center gap-2 rounded-lg bg-[#F4F5F7] text-center">
            <p className="text-sm font-medium">Follower</p>
            <p className="text-[22px] font-bold">
              {formatNumber(user?.friendCount?.receivedFriendRequests ?? 0)}
            </p>
          </div>
          <div className="dark:bg-input grid size-32 place-content-center gap-2 rounded-lg bg-[#F4F5F7] text-center">
            <p className="text-sm font-medium">Following</p>
            <p className="text-[22px] font-bold">
              {formatNumber(user?.friendCount?.sentFriendRequests ?? 0)}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
