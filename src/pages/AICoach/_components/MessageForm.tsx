import Icon from "@/components/Icon";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Loader2 } from "lucide-react";
import React, { useEffect, useMemo, useRef, useState } from "react";
import useMessage from "./use-message";

export default function MessageForm() {
  const { form, onSubmit, isLoading } = useMessage();
  const fileInputRef = useRef<HTMLInputElement>(null);

  // --- Dynamic Typing Placeholder Logic ---
  const [placeholder, setPlaceholder] = useState("");
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const phrases = useMemo(
    () => [
      "Message AI Coach...",
      "Ask for study tips...",
      "Explain quantum physics...",
      "Create a study schedule...",
      "How to manage my time better?",
      "Summarize my notes...",
    ],
    []
  );

  useEffect(() => {
    const currentPhrase = phrases[phraseIndex];
    const typeSpeed = isDeleting ? 50 : 100;

    const timeout = setTimeout(
      () => {
        if (!isDeleting) {
          setPlaceholder(currentPhrase.substring(0, placeholder.length + 1));
          if (placeholder.length === currentPhrase.length) {
            setTimeout(() => setIsDeleting(true), 2000); // Wait before deleting
          }
        } else {
          setPlaceholder(currentPhrase.substring(0, placeholder.length - 1));
          if (placeholder.length === 0) {
            setIsDeleting(false);
            setPhraseIndex((prev: number) => (prev + 1) % phrases.length);
          }
        }
      },
      placeholder.length === currentPhrase.length && !isDeleting ? 2000 : typeSpeed
    );

    return () => clearTimeout(timeout);
  }, [placeholder, isDeleting, phraseIndex, phrases]);
  // ------------------------------------------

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
    if (currentValue instanceof File) return currentValue.name;
    if (Array.isArray(currentValue))
      return currentValue.map((file) => file.name).join(", ");
    return null;
  };

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="relative mt-auto flex w-full flex-col pt-4"
      >
        {getFileNames() && (
          <div className="bg-background/80 mb-3 flex items-center justify-between rounded-lg border border-primary/20 p-2 text-sm backdrop-blur-sm">
            <span className="flex items-center gap-2 truncate text-primary/80">
              <Icon src="/icons/attached.svg" className="size-4" />
              {getFileNames()}
            </span>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={handleDeselectFiles}
              className="h-6 px-2 text-xs hover:bg-destructive/10 hover:text-destructive"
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

        {/* Premium Border Container */}
        <div className="group relative w-full rounded-full transition-all duration-300 ring-1 ring-border/50 focus-within:ring-primary focus-within:ring-2 focus-within:shadow-[0_0_15px_rgba(59,130,246,0.2)]">
          {/* Inner Content (Pill) */}
          <div className="relative flex w-full items-center rounded-full bg-ring/50 p-1 pr-1.5 dark:bg-input">
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="z-10 size-10 shrink-0 rounded-full text-muted-foreground hover:bg-primary/10 hover:text-primary"
              onClick={handleFileSelect}
              disabled={isLoading}
            >
              <Icon src="/icons/attached.svg" className="size-5" />
            </Button>

            <FormField
              control={form.control}
              name="text"
              render={({ field }) => (
                <FormItem className="w-full h-full">
                  <FormControl>
                    <Input
                      placeholder={placeholder}
                      value={typeof field.value === "string" ? field.value : ""}
                      onChange={(e) => form.setValue("text", e.target.value)}
                      className="h-10 w-full border-none bg-transparent px-2 text-sm shadow-none focus-visible:ring-0 focus-visible:ring-offset-0 disabled:opacity-50"
                      disabled={isLoading}
                    />
                  </FormControl>
                </FormItem>
              )}
            />

            <Button
              type="submit"
              variant="default"
              size="icon"
              className="z-10 size-9 shrink-0 rounded-full bg-primary shadow-lg transition-all hover:scale-105 hover:bg-primary/90 active:scale-95 disabled:grayscale"
              disabled={
                isLoading ||
                (typeof form.watch("text") === "string"
                  ? (form.watch("text") as string).trim() === ""
                  : !form.watch("text"))
              }
            >
              {isLoading ? (
                <Loader2 className="size-4 animate-spin" />
              ) : (
                <Icon
                  src="/icons/ai-send.svg"
                  className="size-4 invert dark:invert-0"
                />
              )}
            </Button>
          </div>
        </div>
      </form>
    </Form>
  );
}
