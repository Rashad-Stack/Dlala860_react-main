import Icon from "@/components/Icon";
import { Button } from "@/components/ui/button";
import { DropdownMenuSeparator } from "@/components/ui/dropdown-menu";
import { Link } from "react-router";
import OpenModal from "@/components/Modal/OpenModal";
import DeleteAccount from "./DeleteAccount";


export default function AccountControl() {
    return (
        <div className="">
            {/* my frineds */}
            <OpenModal query={[{ modalId: "setting-popover", openId: "my-friends" }]}>
                <div className="flex items-center justify-between gap-2 py-3 !w-full bg-transparent text-foreground px-0 hover:bg-transparent cursor-pointer ">
                    <p className="text-lg font-medium">My Friends</p>
                    <Icon src="/icons/arrow-down.svg" className="size-4 -rotate-90" />
                </div>
            </OpenModal>

            <DropdownMenuSeparator />
            <OpenModal query={[{ modalId: "setting-popover", openId: "block-user" }]}>
                <div className="flex items-center justify-between gap-2 py-3 !w-full bg-transparent text-foreground px-0 hover:bg-transparent cursor-pointer">
                    <p className="text-lg font-medium">Blocked User</p>
                    <Icon src="/icons/arrow-down.svg" className="size-4 -rotate-90" />
                </div>
            </OpenModal>

            <DropdownMenuSeparator />
            <Link to={'/dashboard/manage-subscription'} className="flex items-center justify-between gap-2 py-3 w-full bg-transparent text-foreground px-0 hover:bg-transparent">
                <p className="text-lg font-medium">Manage Subscriptions</p>
                <Icon src="/icons/arrow-down.svg" className="size-4 cursor-pointer -rotate-90" />
            </Link>
            <DropdownMenuSeparator />
            <DeleteAccount />

            <div className="absolute bottom-6 left-6">
                <Button className="text-sm font-medium rounded-full dark:bg-input">
                    Save Changes
                </Button>
            </div>
        </div>
    )
}
