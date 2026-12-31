import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import usePasswordChange from "./hooks/use-password-change";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import Icon from "@/components/Icon";


export default function PasswordChangeForm() {
    const { form, onSubmit, isLoading } = usePasswordChange();
    const [showCurrentPassword, setShowCurrentPassword] = useState(false);
    const [showNewPassword, setShowNewPassword] = useState(false);
    const [showConfirmNewPassword, setShowConfirmNewPassword] = useState(false);
    return (
        <div className="flex flex-col h-full space-y-6">
            <h1 className="text-lg font-semibold">Change Password</h1>
            <Form {...form}>
                <form
                    onSubmit={form.handleSubmit(onSubmit)}
                    className=""
                >
                    {/* form fields */}
                    <div className="space-y-6">
                        <FormField
                            control={form.control}
                            name="currentPassword"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel className="text-sm font-light text-muted-foreground">Current Password</FormLabel>
                                    <FormControl>
                                        <div className="relative">
                                            <Input
                                                type={showCurrentPassword ? 'text' : 'password'}
                                                placeholder="********"
                                                className="rounded-full h-10 placeholder:text-foreground placeholder:text-base placeholder:font-normal !text-sm font-normal border-none focus:!ring-0 focus:!ring-offset-0 focus:!border-border bg-[#F0F1F4] px-4 dark:bg-input"
                                                {...field}
                                            />
                                            <Button
                                                type="button"
                                                className="!absolute top-[50%] right-0.5 text-foreground  transform -translate-y-1/2"
                                                variant="ghost"
                                                size="icon"
                                                onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                                            >
                                                {showCurrentPassword ? (
                                                    <Icon src="/icons/eye.svg" className="size-5" />
                                                ) : (
                                                    <Icon src="/icons/eye-off.svg" className="size-5" />
                                                )}
                                                <span className="sr-only">
                                                    {showCurrentPassword ? 'Show password' : 'Hide password'}
                                                </span>
                                            </Button>
                                        </div>
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <div className="flex items-center justify-between gap-4">
                            <FormField
                                control={form.control}
                                name="newPassword"
                                render={({ field }) => (
                                    <FormItem className="w-full">
                                        <FormLabel className="text-sm font-light text-muted-foreground">New Password</FormLabel>
                                        <FormControl>
                                            <div className="relative">
                                                <Input
                                                    type={showNewPassword ? 'text' : 'password'}
                                                    placeholder="********"
                                                    className="rounded-full h-10 placeholder:text-foreground placeholder:text-base placeholder:font-normal !text-sm font-normal border-none focus:!ring-0 focus:!ring-offset-0 focus:!border-border bg-[#F0F1F4] px-4 dark:bg-input"
                                                    {...field}
                                                />
                                                <Button
                                                    type="button"
                                                    className="!absolute top-[50%] right-0.5 text-foreground  transform -translate-y-1/2"
                                                    variant="ghost"
                                                    size="icon"
                                                    onClick={() => setShowNewPassword(!showNewPassword)}
                                                >
                                                    {showNewPassword ? (
                                                        <Icon src="/icons/eye.svg" className="size-5" />
                                                    ) : (
                                                        <Icon src="/icons/eye-off.svg" className="size-5" />
                                                    )}
                                                    <span className="sr-only">
                                                        {showNewPassword ? 'Show password' : 'Hide password'}
                                                    </span>
                                                </Button>
                                            </div>
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="confirmNewPassword"
                                render={({ field }) => (
                                    <FormItem className="w-full">
                                        <FormLabel className="text-sm font-light text-muted-foreground">Re-Type New Password</FormLabel>
                                        <FormControl>
                                            <div className="relative">
                                                <Input
                                                    type={showConfirmNewPassword ? 'text' : 'password'}
                                                    placeholder="********"
                                                    className="rounded-full h-10 placeholder:text-foreground placeholder:text-base placeholder:font-normal !text-sm font-normal border-none focus:!ring-0 focus:!ring-offset-0 focus:!border-border bg-[#F0F1F4] px-4 dark:bg-input"
                                                    {...field}
                                                />
                                                <Button
                                                    type="button"
                                                    className="!absolute top-[50%] right-0.5 text-foreground transform -translate-y-1/2"
                                                    variant="ghost"
                                                    size="icon"
                                                    onClick={() => setShowConfirmNewPassword(!showConfirmNewPassword)}
                                                >
                                                    {showConfirmNewPassword ? (
                                                        <Icon src="/icons/eye.svg" className="size-5" />
                                                    ) : (
                                                        <Icon src="/icons/eye-off.svg" className="size-5" />
                                                    )}
                                                    <span className="sr-only">
                                                        {showConfirmNewPassword ? 'Show password' : 'Hide password'}
                                                    </span>
                                                </Button>
                                            </div>
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                        </div>
                    </div>
                    {/* saved */}
                    <div className="absolute bottom-6 left-6">
                        <Button
                            type="submit"
                            disabled={isLoading}
                            className="text-sm font-medium rounded-full cursor-pointer dark:bg-input px-10"
                        >
                            {isLoading ? "Saving..." : "Save Changes"}
                        </Button>
                    </div>
                </form>
            </Form>
        </div>
    )
}
