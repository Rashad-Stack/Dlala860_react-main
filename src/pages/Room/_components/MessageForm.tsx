import Icon from "@/components/Icon";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useRef } from "react";
import useMessage from "./use-message";

export default function MessageForm() {
  const { form, onSubmit } = useMessage();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (files && files.length > 0) {
      const fileArray = Array.from(files);
      form.setValue("text", fileArray.length === 1 ? fileArray[0] : fileArray);
    }
  };

  const handleDeselectFiles = () => {
    form.setValue("text", "");
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const currentValue = form.watch("text");
  const getFileNames = () => {
    if (currentValue instanceof File) {
      return currentValue.name;
    } else if (Array.isArray(currentValue)) {
      return currentValue.map((file) => file.name).join(", ");
    }
    return null;
  };

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="relative mt-4 flex w-full flex-col"
      >
        {getFileNames() && (
          <div className="mb-2 flex items-center justify-between rounded-md border p-2 text-sm">
            <span>Selected files: {getFileNames()}</span>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={handleDeselectFiles}
              className="h-6 px-2 text-xs"
            >
              ✕
            </Button>
          </div>
        )}
        <input
          ref={fileInputRef}
          type="file"
          multiple
          className="hidden"
          onChange={handleFileChange}
          accept="image/*,video/*,audio/*,.pdf,.doc,.docx"
        />
        <div className="relative flex w-full">
          <Button
            type="button"
            variant={"link"}
            size={"icon"}
            className="absolute top-1/2 left-1 z-10 size-8 -translate-y-1/2 rounded-full"
            onClick={handleFileSelect}
          >
            <Icon src="/icons/attached.svg" className="size-4" />
          </Button>
          <FormField
            control={form.control}
            name="text"
            render={({ field }) => (
              <FormItem className="w-full">
                <FormControl>
                  <Input
                    placeholder="Type here..."
                    value={typeof field.value === "string" ? field.value : ""}
                    onChange={(e) => form.setValue("text", e.target.value)}
                    className="bg-ring dark:bg-input rounded-full border-none px-10"
                  />
                </FormControl>
              </FormItem>
            )}
          />
          <Button
            type="submit"
            variant={"secondary"}
            size={"icon"}
            className="dark:bg-card absolute top-1/2 right-1 z-10 size-8 -translate-y-1/2 rounded-full bg-white"
            disabled={
              form.formState.isSubmitting ||
              (typeof form.watch("text") === "string"
                ? (form.watch("text") as string).trim() === ""
                : !form.watch("text"))
            }
          >
            <Icon src="/icons/send.svg" className="size-4" />
          </Button>
        </div>
      </form>
    </Form>
  );
}
