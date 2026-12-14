"use client";
import { useEffect, useState } from "react";
import { useBookingStore } from "@/store/useBookingStore";
import { addDays, format } from "date-fns";
import { motion, AnimatePresence } from "framer-motion";
import { createBooking } from "@/app/actions/booking";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

interface BookingWidgetProps {
  studioId: string;
  pricePerHour: number;
  bookedSlots: string[];
  todayStr: string;
  defaultName: string;
  defaultEmail: string;
}

export default function BookingWidget({
  studioId,
  pricePerHour,
  bookedSlots,
  todayStr,
  defaultName,
  defaultEmail,
}: BookingWidgetProps) {
  const step = useBookingStore((state) => state.step);
  const selectedDate = useBookingStore((state) => state.selectedDate);
  const selectedHour = useBookingStore((state) => state.selectedHour);
  const setStudioId = useBookingStore((state) => state.setStudioId);
  const setStep = useBookingStore((state) => state.setStep);
  const setSelectedDate = useBookingStore((state) => state.setSelectedDate);
  const setSelectedHour = useBookingStore((state) => state.setSelectedHour);
  const resetBooking = useBookingStore((state) => state.resetBooking);

  const router = useRouter();

  const [name, setName] = useState(defaultName);
  const [email, setEmail] = useState(defaultEmail);

  const [isPending, setIsPending] = useState(false);

  const arrayDate = Array.from({ length: 7 }, (_, i) =>
    addDays(new Date(`${todayStr}T12:00:00`), i),
  );

  const arrayHours = [9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20];

  useEffect(() => {
    setStudioId(studioId);
  }, [studioId, setStudioId]);

  async function handleConfirm() {
    if (selectedDate !== null && selectedHour !== null) {
      setIsPending(true);
      const res = await createBooking({
        studioId,
        date: selectedDate,
        hour: selectedHour,
        userName: name,
        userEmail: email,
      });
      setIsPending(false);
      if (!res.success) {
        toast.error(res.error ?? "Помилка при бронюванні");
      }
      if (res.success) {
        router.push(`/booking/${res.bookingId}/success`);
        resetBooking();
        setName("");
        setEmail("");
        toast.success("Студію успішно заброньовано!");
      }
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between rounded-xl bg-zinc-50 p-4">
        <span className="text-sm font-semibold text-zinc-500">
          Крок {step} з 3
        </span>
        <span className="text-sm font-bold text-zinc-900">
          {pricePerHour} $ / год
        </span>
      </div>
      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ opacity: 0, x: 15 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -15 }}
          transition={{ duration: 0.2 }}
        >
          {step === 1 && (
            <div className="space-y-4">
              <h2 className="text-lg font-bold text-zinc-900">Оберіть дату</h2>
              <div className="grid grid-cols-2 gap-3">
                {arrayDate.map((date, index) => (
                  <button
                    key={index}
                    className={`rounded-xl border px-4 py-3 text-sm font-semibold transition-all cursor-pointer ${
                      selectedDate === format(date, "yyyy-MM-dd")
                        ? "bg-zinc-900 text-white border-zinc-900"
                        : "bg-white text-zinc-700 border-zinc-200 hover:border-zinc-400 hover:bg-zinc-50"
                    }`}
                    onClick={() => {
                      setSelectedDate(format(date, "yyyy-MM-dd"));
                      setStep(2);
                    }}
                  >
                    {format(date, "EEE, d MMM")}
                  </button>
                ))}
              </div>
            </div>
          )}
          {step === 2 && (
            <div className="space-y-4">
              <div>
                <h2 className="text-lg font-bold text-zinc-900">Оберіть час</h2>
                <p className="text-sm text-zinc-500">
                  Обрана дата:{" "}
                  {selectedDate
                    ? format(new Date(selectedDate), "d MMMM yyyy")
                    : "не вибрана"}
                </p>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {arrayHours.map((hour, index) => {
                  const isBooked = selectedDate
                    ? bookedSlots.includes(
                        new Date(
                          `${selectedDate}T${String(hour).padStart(2, "0")}:00:00.000Z`,
                        ).toISOString(),
                      )
                    : false;
                  const isPast =
                    selectedDate === todayStr && hour <= new Date().getHours();
                  const isDisabled = isBooked || isPast;
                  return (
                    <button
                      key={index}
                      disabled={isDisabled}
                      className={`rounded-lg border px-3 py-2 text-sm font-medium transition-all cursor-pointer ${
                        selectedHour === hour
                          ? "bg-zinc-900 text-white border-zinc-900"
                          : "bg-white text-zinc-700 border-zinc-200 hover:border-zinc-400"
                      } ${
                        isDisabled
                          ? "bg-zinc-100 text-zinc-400 border-zinc-200 line-through cursor-not-allowed"
                          : ""
                      }`}
                      onClick={() => setSelectedHour(hour)}
                    >
                      {hour === 9
                        ? `0${hour}:00 - ${hour + 1}:00`
                        : hour > 9
                          ? `${hour}:00 - ${hour + 1}:00`
                          : `0${hour}:00 - 0${hour + 1}:00`}
                    </button>
                  );
                })}
              </div>
              <div className="mt-6 flex gap-3 pt-4 border-t border-zinc-100">
                <button
                  onClick={() => setStep(1)}
                  className="flex-1 rounded-xl border border-zinc-200 bg-white py-3 text-sm font-bold text-zinc-700 transition-colors hover:bg-zinc-50 cursor-pointer"
                >
                  ← Назад до дати
                </button>
                <button
                  disabled={selectedHour === null}
                  onClick={() => setStep(3)}
                  className={`flex-1 rounded-xl py-3 text-sm font-bold transition-all cursor-pointer ${
                    selectedHour !== null
                      ? "bg-zinc-900 text-white hover:bg-zinc-800"
                      : "bg-zinc-200 text-zinc-400 cursor-not-allowed"
                  }`}
                >
                  Далі →
                </button>
              </div>
            </div>
          )}
          {step === 3 && (
            <div className="space-y-5">
              <h2 className="text-lg font-bold text-zinc-900">Ваші контакти</h2>

              <div className="rounded-xl bg-zinc-50 border border-zinc-200 p-4 space-y-1.5 text-sm">
                <div className="flex justify-between">
                  <span className="text-zinc-500">Дата зйомки:</span>
                  <span className="font-semibold text-zinc-900">
                    {selectedDate}
                  </span>
                </div>
                {selectedHour !== null && (
                  <div className="flex justify-between">
                    <span className="text-zinc-500">Часовий слот:</span>
                    <span className="font-semibold text-zinc-900">
                      {selectedHour}:00 - {selectedHour + 1}:00
                    </span>
                  </div>
                )}
                <div className="flex justify-between pt-2 border-t border-zinc-200">
                  <span className="text-zinc-500">До сплати:</span>
                  <span className="font-bold text-zinc-900">
                    {pricePerHour} $
                  </span>
                </div>
              </div>

              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-semibold text-zinc-700 mb-1">
                    Ваше імя
                  </label>
                  <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    type="text"
                    placeholder="Олена Коваленко"
                    className="w-full rounded-xl border border-zinc-200 px-4 py-2.5 text-sm text-zinc-900 outline-none transition-all focus:border-zinc-900"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-zinc-700 mb-1">
                    Ваш Email
                  </label>
                  <input
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    type="email"
                    placeholder="olena@example.com"
                    className="w-full rounded-xl border border-zinc-200 px-4 py-2.5 text-sm text-zinc-900 outline-none transition-all focus:border-zinc-900"
                  />
                </div>
              </div>

              <div className="mt-6 flex gap-3 pt-4 border-t border-zinc-100">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="rounded-xl border border-zinc-200 bg-white px-4 py-3 text-sm font-bold text-zinc-700 transition-colors hover:bg-zinc-50 cursor-pointer"
                >
                  ← Назад
                </button>
                <button
                  type="button"
                  disabled={isPending || !name.trim() || !email.trim()}
                  className="flex-1 rounded-xl bg-zinc-900 py-3 text-sm font-bold text-white transition-all hover:bg-zinc-800 disabled:bg-zinc-200 disabled:text-zinc-400 disabled:cursor-not-allowed cursor-pointer"
                  onClick={handleConfirm}
                >
                  Підтвердити бронювання
                </button>
              </div>
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
