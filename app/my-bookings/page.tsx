import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import Link from "next/link";
import Image from "next/image";
import CancelBookingButton from "@/components/CancelBookingButton";
import { format } from "date-fns";

export default async function MyBookingsPage() {
  const session = await auth();

  if (!session?.user?.id) {
    redirect("/login");
  }

  const bookings = await prisma.booking.findMany({
    where: { userId: session.user.id },
    include: { studio: true },
    orderBy: { startTime: "desc" },
  });

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-zinc-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight text-zinc-900">
              Мої бронювання
            </h1>
            <p className="mt-1 text-sm text-zinc-500">
              Керуйте запланованими зйомками та переглядайте електронні квитки
            </p>
          </div>
          <Link
            href="/"
            className="rounded-xl border border-zinc-200 bg-white px-4 py-2.5 text-sm font-bold text-zinc-700 transition-colors hover:bg-zinc-100"
          >
            + Нове бронювання
          </Link>
        </div>

        {bookings.length === 0 ? (
          <div className="rounded-3xl border border-zinc-200 bg-white p-12 text-center shadow-sm">
            <h2 className="text-xl font-bold text-zinc-900">
              У вас ще немає бронювань
            </h2>
            <p className="mt-2 text-sm text-zinc-500">
              Оберіть студію в каталозі та забронюйте зручний часовий слот
            </p>
            <Link
              href="/"
              className="mt-6 inline-block rounded-xl bg-zinc-900 px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-zinc-800"
            >
              Обрати студію →
            </Link>
          </div>
        ) : (
          <ul className="space-y-4">
            {bookings.map((booking) => {
              const startHour = String(
                booking.startTime.getUTCHours(),
              ).padStart(2, "0");
              const endHour = String(booking.endTime.getUTCHours()).padStart(
                2,
                "0",
              );

              return (
                <li
                  key={booking.id}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-5 rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm transition-all hover:shadow-md"
                >
                  <div className="flex items-center gap-4">
                    <div className="relative h-20 w-24 shrink-0 overflow-hidden rounded-xl border border-zinc-200 bg-zinc-100">
                      <Image
                        src={booking.studio.imageUrl ?? ""}
                        alt={booking.studio.name}
                        fill
                        className="object-cover"
                        sizes="96px"
                      />
                    </div>

                    <div>
                      <h2 className="text-lg font-bold text-zinc-900">
                        {booking.studio.name}
                      </h2>
                      <p className="mt-1 text-sm text-zinc-600">
                        {format(booking.date, "dd.MM.yyyy")} · {startHour}:00 –{" "}
                        {endHour}:00
                      </p>
                      <span className="mt-1.5 inline-block rounded-md bg-zinc-100 px-2 py-0.5 text-xs font-bold text-zinc-800">
                        ${booking.studio.pricePerHour}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 sm:shrink-0">
                    <Link
                      href={`/booking/${booking.id}/success`}
                      className="flex-1 sm:flex-none text-center rounded-xl bg-zinc-900 px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-zinc-800"
                    >
                      Квиток
                    </Link>
                    <CancelBookingButton bookingId={booking.id} />
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}
