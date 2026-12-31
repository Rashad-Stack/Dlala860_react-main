import useModal from "@/components/Modal/useModal";
import { useCreateRoomMutation } from "@/store/api/rooms.api";
import type { TRoom } from "@/types";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";

export const roomPrivacyOptions = ["PUBLIC", "PRIVATE"];
const roomTypeValues = [
  "SOLO_STUDY",
  "OPEN_STUDY",
  "GROUP_STUDY",
  "POMODORO",
] as const;
export const roomTypeOptions = [
  {
    label: "Solo Study Room",
    value: "SOLO_STUDY",
  },
  {
    label: "Open Study Room",
    value: "OPEN_STUDY",
  },
  {
    label: "Group Study Room",
    value: "GROUP_STUDY",
  },
  {
    label: "Pomodoro Study Room",
    value: "POMODORO",
  },
];

const memberCapacityValues = ["1", "5", "25", "50", "300"] as const;
export const memberCapacityOptions = [
  { label: "Single Member", value: "1" },
  { label: "1-5 Members", value: "5" },
  { label: "6-25 Members", value: "25" },
  { label: "26-50 Members", value: "50" },
  { label: "100+ Members", value: "300" },
];

const formSchema = z.object({
  roomName: z.string().min(2, {
    message: "Room name must be provided.",
  }),
  topic: z.string().min(2, {
    message: "Topic must be provided.",
  }),

  description: z.string().min(100, {
    message: "Description must be at least 100 characters long.",
  }),

  roomPrivacy: z.enum(roomPrivacyOptions, {
    message: "Room privacy must be selected.",
  }),
  roomType: z.enum(roomTypeValues, {
    message: "Room type must be selected.",
  }),
  memberCapacity: z.enum(memberCapacityValues, {
    message: "Member capacity must be selected.",
  }),
});

export default function useCreateRoom() {
  const { close } = useModal();
  const [createRoom] = useCreateRoomMutation();
  const [isSoloRoom, setIsSoloRoom] = useState(true); // Default is SOLO_STUDY
  const [filteredMemberOptions, setFilteredMemberOptions] = useState(
    memberCapacityOptions.filter((o) => o.value === "1")
  );

  // 1. Define your form.
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      roomName: "",
      topic: "",
      roomPrivacy: roomPrivacyOptions[1], // Default to PRIVATE for SOLO_STUDY
      roomType: roomTypeValues[0], // Default to SOLO_STUDY
      memberCapacity: memberCapacityValues[0], // Default to "1"
    },
  });

  // Auto-set privacy to PRIVATE when SOLO_STUDY is selected
  useEffect(() => {
    const subscription = form.watch((value, { name }) => {
      if (name === "roomType") {
        if (value.roomType === "SOLO_STUDY") {
          // Solo room selected
          setIsSoloRoom(true);
          form.setValue("roomPrivacy", "PRIVATE", { shouldValidate: true });
          form.setValue("memberCapacity", "1", {
            shouldValidate: true,
            shouldDirty: true,
          });
          setFilteredMemberOptions(
            memberCapacityOptions.filter((o) => o.value === "1")
          );
        } else {
          // Group room selected
          setIsSoloRoom(false);
          setFilteredMemberOptions(
            memberCapacityOptions.filter((o) => o.value !== "1")
          );
          // Reset memberCapacity if it was "1"
          if (form.getValues("memberCapacity") === "1") {
            form.setValue("memberCapacity", "5", {
              shouldValidate: true,
              shouldDirty: true,
            });
          }
        }
      }
    });

    return () => subscription.unsubscribe();
  }, [form]);

  // 2. Define a submit handler.
  async function onSubmit(values: z.infer<typeof formSchema>) {
    const toastId = toast.loading("Creating room...");
    console.log("values: ", values);
    try {
      // Simulate API call
      await createRoom({
        name: values.roomName,
        topic: values.topic,
        privacy: values.roomPrivacy as TRoom["privacy"],
        roomType: values.roomType as TRoom["roomType"],
        capacity: Number(values.memberCapacity),
        description: values.description,
        breakMinutes: 5,
        focusMinutes: 25,
      }).unwrap();

      toast.success("Room created successfully!", { id: toastId });
      form.reset();
      close(["modal"]);
    } catch (error) {
      const err = error as Error;
      console.error("Error creating room:", error);
      toast.error(err.message || "Failed to create room. Please try again.", {
        id: toastId,
      });
    }
  }

  return { form, onSubmit, isSoloRoom, filteredMemberOptions };
}
