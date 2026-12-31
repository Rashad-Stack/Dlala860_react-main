import useModal from "@/components/Modal/useModal";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";

export const age = ["Everyone", "People you follow", "No one"];
export const country = ["Everyone", "People you follow", "No one"];
export const areaOfStudy = ["Everyone", "People you follow", "No one"];

const formSchema = z.object({
  age: z.enum(age, {
    error: "Age must be provided.",
  }),
  country: z.enum(country, {
    error: "Country must be provided.",
  }),
  areaOfStudy: z.enum(areaOfStudy, {
    error: "Area of study must be provided.",
  }),
});

export default function useProfile() {
  const { close } = useModal();
  // 1. Define your form.
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      age: "Everyone",
      country: "Everyone",
      areaOfStudy: "Everyone",
    },
  });

  // 2. Define a submit handler.
  function onSubmit() {
    // Do something with the form values.
    // ✅ This will be type-safe and validated.
    // console.log(values);
    const promise = new Promise((resolve) => setTimeout(resolve, 3000));
    toast.promise(promise, {
      loading: "Saving...",
      success: () => {
        close(["ProfileTab", "popover"]);

        form.reset();
        return "Profile settings updated!";
      },
      error: "Something went wrong.",
    });
  }

  return { form, onSubmit };
}
