"use client";
import { useState } from "react";
import { cancelBooking } from "@/app/actions/booking";
import { toast } from "sonner";

export default function CancelBookingButton({
  bookingId,
}: {
  bookingId: string;
}) {
  const [isPending, setIsPending] = useState(false);

  const handleCancel = async () => {
    setIsPending(true);
    const res = await cancelBooking(bookingId);
    if (res.success === true) {
      toast.success("Бронювання скасовано");
    } else {
      toast.error(res.error ?? "Помилка при скасуванні");
    }
    setIsPending(false);
  };

  return (
    <button
      type="button"
      disabled={isPending}
      onClick={handleCancel}
      className="rounded-xl border border-zinc-200 bg-white px-4 py-2.5 text-sm font-semibold text-zinc-600 transition-colors hover:border-red-200 hover:bg-red-50 hover:text-red-600 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
    >
      {isPending ? "Скасування..." : "Скасувати"}
    </button>
  );
}
