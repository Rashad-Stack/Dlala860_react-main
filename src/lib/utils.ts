import { clsx, type ClassValue } from "clsx";
import { format } from "date-fns";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function transformErrorResponse(error: unknown, defaultMessage: string) {
  const errorMessage =
    (error as { data?: { message?: string } })?.data?.message || defaultMessage;

  return errorMessage;
}

export function formatDateToReadable(date: string | Date): string {
  return format(new Date(date), "dd MMM, yyyy");
}

export const formatNumber = (num: number): string => {
  if (num >= 1000000) return (num / 1000000).toFixed(1).replace(".0", "") + "M";
  if (num >= 1000) return (num / 1000).toFixed(1).replace(".0", "") + "K";
  return num.toString();
};

export const createChannelId = (id1: string, id2: string) => {
  const sorted = [id1, id2].sort();
  // Simple hash function (or use a library like crypto-js)
  const str = sorted.join("");
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash = hash & hash; // Convert to 32bit integer
  }
  return `dm-${Math.abs(hash)}`;
};

// Utility function to calculate completion percentage
export function calculateCompletionPercentage(
  completed: number,
  total: number,
): number {
  if (total === 0) return 0;
  return Math.round((completed / total) * 100);
}
