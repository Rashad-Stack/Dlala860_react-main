import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import useAudio, { activeAudioSource, mic } from "./use-audio";

export default function AudioForm() {
  const { form, onSubmit } = useAudio();

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <FormField
          control={form.control}
          name="activeAudioSource"
          render={({ field }) => (
            <FormItem className="flex w-full justify-between">
              <FormLabel className="md:text-lg font-medium">
                Active audio source
              </FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger className="border-border w-[180px] border cursor-pointer">
                    <SelectValue placeholder="Select option" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent className="bg-input">
                  {activeAudioSource.map((option) => (
                    <SelectItem key={option} value={option} className="dark:hover:bg-card cursor-pointer">
                      {option}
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
          name="mic"
          render={({ field }) => (
            <FormItem className="flex w-full justify-between">
              <FormLabel className="md:text-lg font-medium">Mic</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger className="border-border w-[180px] border cursor-pointer">
                    <SelectValue placeholder="Select option" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent className="bg-input">
                  {mic.map((option) => (
                    <SelectItem key={option} value={option} className="dark:hover:bg-card cursor-pointer">
                      {option}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <FormMessage />
            </FormItem>
          )}
        />

        <Button
          type="submit"
          size={"lg"}
          className="w-full"
          disabled={form.formState.isSubmitting || !form.formState.isValid}
        >
          Save
        </Button>
      </form>
    </Form>
  );
}
