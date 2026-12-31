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

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { Textarea } from "@/components/ui/textarea";
import useCreateRoom, {
  roomPrivacyOptions,
  roomTypeOptions,
} from "./use-create-room";

export default function CreateRoomForm() {
  const { form, onSubmit, isSoloRoom, filteredMemberOptions } = useCreateRoom();

  // Watch roomType to disable privacy selector for SOLO_STUDY
  const roomType = form.watch("roomType");

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <h2 className="text-xl font-semibold">Create new room</h2>
        <FormField
          control={form.control}
          name="roomName"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Room Name</FormLabel>
              <FormControl>
                <Input
                  placeholder="Write room name..."
                  {...field}
                  className="bg-input rounded-none"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="topic"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Topic Name</FormLabel>
              <FormControl>
                <Input
                  placeholder="Write topic title..."
                  {...field}
                  className="bg-input rounded-none"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="roomPrivacy"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Room Privacy</FormLabel>
              <Select
                onValueChange={field.onChange}
                defaultValue={field.value}
                disabled={roomType === "SOLO_STUDY"}
              >
                <FormControl>
                  <SelectTrigger className="bg-input border-border w-full cursor-pointer rounded-none border-1">
                    <SelectValue placeholder="Select room privacy" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent className="dark:bg-input">
                  {roomPrivacyOptions.map((option) => (
                    <SelectItem
                      key={option}
                      value={option}
                      className="dark:hover:bg-primary cursor-pointer"
                    >
                      {option}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {roomType === "SOLO_STUDY" && (
                <p className="text-sm text-muted-foreground">
                  Solo study rooms are automatically set to private
                </p>
              )}
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="roomType"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Room Type</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger className="bg-input border-border w-full cursor-pointer rounded-none border-1">
                    <SelectValue placeholder="Select room type" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent className="dark:bg-input">
                  {roomTypeOptions.map((option) => (
                    <SelectItem
                      key={option.value}
                      value={option.value}
                      className="dark:hover:bg-primary cursor-pointer"
                    >
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="memberCapacity"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Member Capacity</FormLabel>
              <Select
                onValueChange={field.onChange}
                defaultValue={field.value}
                disabled={isSoloRoom}
              >
                <FormControl>
                  <SelectTrigger className="bg-input border-border w-full cursor-pointer rounded-none border-1">
                    <SelectValue placeholder="Select member capacity" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent className="dark:bg-input">
                  {filteredMemberOptions.map((option) => (
                    <SelectItem
                      key={option.label}
                      value={option.value}
                      className="dark:hover:bg-primary cursor-pointer"
                    >
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {isSoloRoom && (
                <p className="text-sm text-muted-foreground">
                  Solo study rooms are limited to single member
                </p>
              )}
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="description"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Room Description</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="Write room description..."
                  {...field}
                  className="bg-input border-border min-h-[120px] w-full rounded-none border-1 p-2"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button
          type="submit"
          className="w-full"
          size={"sm"}
          disabled={form.formState.isSubmitting || !form.formState.isValid}
        >
          Create Room
        </Button>
      </form>
    </Form>
  );
}
