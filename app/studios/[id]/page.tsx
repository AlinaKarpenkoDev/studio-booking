import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import Link from "next/link";
import BookingWidget from "@/components/BookingWidget";
import Image from "next/image";
import { format } from "date-fns";
import { auth } from "@/auth";

export default async function StudioPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const session = await auth();

  const studio = await prisma.studio.findUnique({
    where: { id },
    include: {
      bookings: {
        select: {
          startTime: true,
        },
      },
    },
  });

  if (!studio) {
    notFound();
  }

  const bookedSlots = studio.bookings.map((b) => b.startTime.toISOString());

  return (
    <div className="min-h-screen bg-zinc-50 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-semibold text-zinc-600 transition-colors hover:text-zinc-900 mb-8"
        >
          ← Назад до каталогу
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 overflow-hidden rounded-2xl bg-white border border-zinc-200 shadow-sm">
            <div className="relative h-80 sm:h-96 w-full">
              <Image
                src={studio.imageUrl ?? ""}
                alt={studio.name}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 60vw"
              />
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <h1 className="text-2xl sm:text-3xl font-extrabold text-zinc-900">
                  {studio.name}
                </h1>
                <span className="rounded-xl bg-zinc-900 px-4 py-1.5 text-base font-bold text-white">
                  ${studio.pricePerHour} / год
                </span>
              </div>
              <p className="mt-4 text-base leading-relaxed text-zinc-600">
                {studio.description}
              </p>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl bg-white p-6 sm:p-8 shadow-sm border border-zinc-200">
              <h2 className="text-xl font-bold text-zinc-900">
                Оформлення бронювання
              </h2>
              <p className="mt-1 text-sm text-zinc-500">
                Оберіть зручну дату та вільний час
              </p>
              <BookingWidget
                pricePerHour={studio.pricePerHour}
                studioId={studio.id}
                bookedSlots={bookedSlots}
                todayStr={format(new Date(), "yyyy-MM-dd")}
                defaultName={session?.user?.name ?? ""}
                defaultEmail={session?.user?.email ?? ""}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
