import SelectInput from "@/components/SelectInput";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { useGetMeQuery } from "@/store/api/auth.api";
import { useCountriesQuery } from "@/store/api/user.api";
import { XIcon } from "lucide-react";
import { useSearchParams } from "react-router";
import useEditPersonalInfo from "./hooks/use-edit-personal-info";

export default function EditPersonalInfo() {
  const { data: user } = useGetMeQuery();
  const { data: countries, isLoading } = useCountriesQuery();

  const { form, onSubmit } = useEditPersonalInfo();
  const [searchParams, setSearchParams] = useSearchParams();

  // const pop = searchParams.get("pop") || "personal-information";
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

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <FormField
            control={form.control}
            name="avatarUrl"
            render={({ field }) => (
              <FormItem className="mt-4 flex flex-col items-center justify-center gap-3">
                <Avatar className="size-[136px] object-cover">
                  <AvatarImage
                    src={
                      field.value instanceof File
                        ? URL.createObjectURL(field.value)
                        : field.value || ""
                    }
                    alt={user?.name || "Profile Picture"}
                    className="object-cover"
                  />
                  <AvatarFallback className="uppercase">
                    {user?.name ? user.name.slice(0, 2) : ""}
                  </AvatarFallback>
                </Avatar>
                <FormLabel className="bg-primary w-fit cursor-pointer rounded-full px-4 py-2.5 text-sm font-semibold text-white">
                  Upload Image
                </FormLabel>
                <FormControl>
                  <Input
                    type="file"
                    name={field.name}
                    ref={field.ref}
                    onBlur={field.onBlur}
                    onChange={(event) => {
                      const file = event.target.files?.[0];
                      field.onChange(file);
                    }}
                    hidden
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="firstName"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-muted-foreground text-sm font-light">
                  First Name
                </FormLabel>
                <FormControl>
                  <Input
                    type="text"
                    placeholder="First Name"
                    className="placeholder:text-foreground focus:!border-border dark:bg-input h-10 rounded-full border-none bg-[#F0F1F4] px-4 !text-sm font-normal placeholder:text-base placeholder:font-normal focus:!ring-0 focus:!ring-offset-0"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="lastName"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-muted-foreground text-sm font-light">
                  Last Name
                </FormLabel>
                <FormControl>
                  <Input
                    type="text"
                    placeholder="Last Name"
                    className="placeholder:text-foreground focus:!border-border dark:bg-input h-10 rounded-full border-none bg-[#F0F1F4] px-4 !text-sm font-normal placeholder:text-base placeholder:font-normal focus:!ring-0 focus:!ring-offset-0"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="country"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-muted-foreground text-sm font-light">
                  Country/Region
                </FormLabel>
                <FormControl className="w-full">
                  {isLoading ? (
                    <Skeleton className="h-10 w-full rounded-full" />
                  ) : (
                    <SelectInput
                      options={countries || []}
                      value={field.value}
                      onValueChange={(value: string) => field.onChange(value)}
                      placeholder="Select Country/Region"
                      triggerClassName="rounded-full h-10 placeholder:text-foreground placeholder:text-base placeholder:font-normal !text-sm font-normal border-none focus:!ring-0 focus:!ring-offset-0 focus:!border-border bg-[#F0F1F4] px-4 w-full text-foreground dark:bg-input dark:hover:bg-input cursor-pointer"
                    />
                  )}
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="studyField"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-muted-foreground text-sm font-light">
                  Study Field
                </FormLabel>
                <FormControl className="w-full">
                  <SelectInput
                    options={studyFieldOptions}
                    value={field.value}
                    onValueChange={(value: string) => field.onChange(value)}
                    placeholder="Select Study Field"
                    triggerClassName="rounded-full h-10 placeholder:text-foreground placeholder:text-base placeholder:font-normal !text-sm font-normal border-none focus:!ring-0 focus:!ring-offset-0 focus:!border-border bg-[#F0F1F4] px-4 w-full text-foreground dark:bg-input dark:hover:bg-input cursor-pointer"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <div className="flex items-center gap-3">
            <button
              onClick={() => handleChange(false)}
              className="border-border dark:bg-input cursor-pointer rounded-full border p-2.5 text-sm font-medium text-[#595B5E] dark:text-white"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="bg-primary cursor-pointer rounded-full px-3.5 py-2.5 text-sm font-medium text-white"
            >
              Save changes
            </button>
          </div>
        </form>
      </Form>
    </div>
  );
}

const studyFieldOptions = [
  { label: "Medicine", value: "Medicine" },
  { label: "Engineering", value: "Engineering" },
  { label: "Law", value: "Law" },
  { label: "Business Administration", value: "Business Administration" },
  { label: "Computer Science", value: "Computer Science" },
  { label: "Architecture", value: "Architecture" },
  { label: "Education", value: "Education" },
  { label: "Economics", value: "Economics" },
  { label: "Philosophy", value: "Philosophy" },
  { label: "Psychology", value: "Psychology" },
  { label: "Political Science", value: "Political Science" },
  { label: "Fine Arts", value: "Fine Arts" },
  { label: "Nursing", value: "Nursing" },
  { label: "Pharmacy", value: "Pharmacy" },
  { label: "Dentistry", value: "Dentistry" },
  { label: "Agriculture", value: "Agriculture" },
  { label: "Veterinary Science", value: "Veterinary Science" },
  {
    label: "Journalism & Mass Communication",
    value: "Journalism & Mass Communication",
  },
  { label: "Environmental Science", value: "Environmental Science" },
  { label: "Mathematics & Statistics", value: "Mathematics & Statistics" },
  { label: "Physics", value: "Physics" },
  { label: "Chemistry", value: "Chemistry" },
  { label: "Biology", value: "Biology" },
];
