import useModal from "@/components/Modal/useModal";
import { useAppDispatch } from "@/hooks";
import { useRegisterMutation } from "@/store/api/auth.api";
import { login as loginAction } from "@/store/slices/auth.slice";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router";
import { toast } from "sonner";
import { z } from "zod";

const formSchema = z
  .object({
    name: z.string().min(1, "Name is required"),
    username: z.string().min(1, "User Name is required"),
    email: z.string().min(1, "Username or email is required"),
    password: z.string().min(6, "Password must be at least 6 characters long"),
    confirmPassword: z
      .string()
      .min(6, "Confirm Password must be at least 6 characters long"),
    termAndCondition: z.boolean().optional(),
  //   dateOfBirth: z
  //     .date()
  //     .min(new Date(1900, 0, 1), "Date of birth is required")
  //     .refine(
  //       (date) => {
  //         const threeYearsAgo = new Date();
  //         threeYearsAgo.setFullYear(threeYearsAgo.getFullYear() - 3);
  //         return date <= threeYearsAgo;
  //       },
  //       {
  //         message: "You must be at least 3 years old",
  //       },
  //     ),
  // })
  // .superRefine((data, ctx) => {
  //   if (data.password !== data.confirmPassword) {
  //     ctx.addIssue({
  //       code: "custom",
  //       message: "Passwords are not matched",
  //       path: ["confirmPassword"],
  //     });
  //   }
  //   if (!data.dateOfBirth) {
  //     ctx.addIssue({
  //       code: "custom",
  //       message: "Date of birth is required",
  //       path: ["dateOfBirth"],
  //     });
  //   }
  });

export default function useSignup() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { close } = useModal();

  const [register] = useRegisterMutation();

  // 1. Define your form.
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      username: "",
      email: "",
      password: "",
      confirmPassword: "",
      termAndCondition: false,
    },
  });

  // 2. Define a submit handler.
  async function onSubmit(values: z.infer<typeof formSchema>) {
    console.log("🚀 ~ use-signup.ts:70 ~ onSubmit ~ values:", values);

    const toastId = toast.loading("Creating account...");
    try {
      const registerData = {
        name: values.name,
        username: values.username,
        email: values.email,
        passwordHash: values.password,
        // dateOfBirth: values.dateOfBirth
        //   ? values.dateOfBirth.toISOString().split("T")[0]
        //   : undefined,
      };
      const response = await register(registerData).unwrap();

      // Explicitly sync token to Redux state from registration response
      // Backend returns User & { token: string } in response.data
      const token = response.data?.token;
      if (token) {
        dispatch(loginAction({ token }));
      }

      toast.success("Account created successfully!", { id: toastId });
      form.reset();
      // open([
      //   {
      //     modalId: "modal",
      //     openId: "login",
      //   },
      // ]);

      close(["modal", "signup"]);
      navigate("/dashboard", { replace: true });
    } catch (error) {
      const err = error as Error;
      console.error("Error creating account:", error);
      toast.error(
        err.message || "Failed to create account. Please try again.",
        {
          id: toastId,
        },
      );
    }
  }

  return { form, onSubmit };
}
