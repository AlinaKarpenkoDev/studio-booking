import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import { format } from "date-fns";
import Link from "next/link";
import Image from "next/image";

export default async function BookingPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const booking = await prisma.booking.findUnique({
    where: { id },
    include: { studio: true },
  });

  if (!booking) {
    notFound();
  }

  const startHour = String(booking.startTime.getUTCHours()).padStart(2, "0");
  const endHour = String(booking.endTime.getUTCHours()).padStart(2, "0");

  return (
    <div className="min-h-screen bg-zinc-50 flex items-center justify-center py-12 px-4">
      <div className="w-full max-w-lg overflow-hidden rounded-3xl bg-white border border-zinc-200 shadow-lg">
        <div className="bg-emerald-600 px-6 py-5 text-white text-center">
          <span className="inline-block rounded-full bg-white/20 px-3 py-1 text-xs font-bold uppercase tracking-wider">
            ✓ Бронювання підтверджено
          </span>
          <h1 className="mt-2 text-2xl font-extrabold">
            Ваш електронний квиток
          </h1>
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          <div className="flex items-center gap-4">
            <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl border border-zinc-200">
              <Image
                src={booking.studio.imageUrl ?? ""}
                alt={booking.studio.name}
                fill
                sizes="80px"
                className="object-cover"
              />
            </div>

            <div>
              <h2 className="text-xl font-bold text-zinc-900">
                {booking.studio.name}
              </h2>
              <p className="text-xs text-zinc-400 font-mono mt-1">
                ID: {booking.id}
              </p>
            </div>
          </div>

          <div className="rounded-2xl bg-zinc-50 border border-zinc-200 p-4 space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-zinc-500">Дата та час:</span>
              <span className="font-semibold text-zinc-900">
                {format(booking.date, "dd.MM.yyyy")} ({startHour}:00 – {endHour}
                :00)
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-500">Замовник:</span>
              <span className="font-semibold text-zinc-900">
                {booking.userName}
              </span>
            </div>
            <div className="flex justify-between pt-3 border-t border-zinc-200">
              <span className="text-zinc-500">До сплати на місці:</span>
              <span className="text-lg font-extrabold text-zinc-900">
                {booking.studio.pricePerHour} $
              </span>
            </div>
          </div>

          <Link
            href="/"
            className="block w-full text-center rounded-xl bg-zinc-900 py-3.5 text-sm font-bold text-white transition-colors hover:bg-zinc-800"
          >
            ← Повернутися на головну
          </Link>
        </div>
      </div>
    </div>
  );
}
