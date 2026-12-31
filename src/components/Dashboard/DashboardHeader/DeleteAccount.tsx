import Icon from "@/components/Icon";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { useState } from "react";

import DeleteAccountForm from "./DeleteAccountForm";


export default function DeleteAccount() {
    const [openItem, setOpenItem] = useState<string>("");
    const [isDeleted, setIsDeleted] = useState(false);

    return (
        <Accordion
            type="single"
            collapsible className="w-full"
            onValueChange={(value) => setOpenItem(value)}
        >
            <AccordionItem value="item-1" className="border-0" >
                <AccordionTrigger>
                    <div className="flex items-center justify-between gap-2 py-3 w-full bg-transparent text-foreground px-0 hover:bg-transparent border-b rounded-none">
                        <p className="text-lg font-medium">Delete Account</p>
                        <Icon src="/icons/arrow-down.svg" className={`text-foreground pointer-events-none size-5 shrink-0 translate-y-0.5 transition-transform duration-200 -rotate-90 ${openItem === "item-1" ? "rotate-0" : ""}`} />
                    </div>
                </AccordionTrigger>
                {
                    !isDeleted ? (
                        <AccordionContent>
                            <div className="bg-[#F4F5F7] dark:bg-input py-6 rounded-xl">
                                <p className="text-lg font-medium text-center">Are you sure you want to delete your account?</p>
                                <div className="flex items-center justify-center gap-10 mt-6">
                                    <Button onClick={() => setIsDeleted(true)} variant={"destructive"} className="px-10 h-9 rounded-full">
                                        Yes
                                    </Button>
                                    <Button onClick={() => setIsDeleted(false)} className="px-10 h-9 rounded-full">
                                        No
                                    </Button>
                                </div>
                            </div>
                        </AccordionContent>
                    ) : (
                        <AccordionContent>
                            <DeleteAccountForm setIsDeleted={setIsDeleted} />
                        </AccordionContent>
                    )
                }
            </AccordionItem>
        </Accordion>
    )
}
