import { useGetMeQuery } from "@/store/api/auth.api";
import {
  useUpdateProfileMutation,
  useUploadProfileMutation,
} from "@/store/api/user.api";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";

const formSchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  country: z.string().min(1, "Country is required"),
  studyField: z.string().min(1, "Field of study is required"),
  avatarUrl: z
    .union([
      z.string().url("Profile picture must be a valid URL."),
      z
        .instanceof(File)
        .refine(
          (file) => file.size <= 5 * 1024 * 1024, // 5MB limit
          "File size must be less than 5MB.",
        )
        .refine(
          (file) =>
            ["image/jpeg", "image/png", "image/jpg", "image/webp"].includes(
              file.type,
            ),
          "Only JPEG, PNG, JPG, and WebP files are allowed.",
        ),
    ])
    .optional(),
});

export default function useEditPersonalInfo() {
  // const { close } = useModal();

  const { data: user } = useGetMeQuery();
  const [uploadPicture] = useUploadProfileMutation();
  const [updateProfile] = useUpdateProfileMutation();

  // 1. Define your form.
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      firstName: user?.name.split(" ")[0] || " ",
      lastName: user?.name.split(" ")[1] || " ",
      country: user?.country || "",
      studyField: user?.studyField || "",
      avatarUrl: user?.avatarUrl || undefined,
    },
  });

  // 2. Define a submit handler.
  async function onSubmit(values: z.infer<typeof formSchema>) {
    const toastId = toast.loading("Updating personal information...");
    try {
      // Upload profile image if provided
      if (values.avatarUrl instanceof File) {
        const formData = new FormData();
        formData.append("file", values.avatarUrl);
        const result = await uploadPicture(formData).unwrap();

        if (!result?.url) throw new Error("Image upload failed");

        values.avatarUrl = result?.url;
      }

      // Update user profile
      await updateProfile({
        name: `${values.firstName} ${values.lastName}`,
        country: values.country,
        studyField: values.studyField,
        ...(values.avatarUrl && { avatarUrl: values.avatarUrl }),
      }).unwrap();

      toast.success("Personal information updated successfully!", {
        id: toastId,
      });
      // close();
    } catch (error) {
      const err = error as Error;
      console.error("Failed to update personal information:", err);
      toast.error(err.message || "Failed to update personal information.", {
        id: toastId,
      });
    }
  }

  return { form, onSubmit };
}
