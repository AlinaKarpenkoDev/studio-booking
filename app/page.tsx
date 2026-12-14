import { prisma } from "@/lib/prisma";
import Link from "next/link";
import Image from "next/image";

export default async function HomePage() {
  const studios = await prisma.studio.findMany();
  return (
    <div className="min-h-screen bg-zinc-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-10">
          <h1 className="text-3xl font-extrabold tracking-tight text-zinc-900 sm:text-4xl">
            Студії та обладнання для зйомок
          </h1>
          <p className="mt-2 text-base text-zinc-600">
            Оберіть простір та забронюйте вільний часовий слот онлайн
          </p>
        </div>

        <ul className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {studios.map((studio) => (
            <li
              className="rounded-2xl bg-white shadow-sm border border-zinc-200 overflow-hidden flex flex-col justify-between transition-all hover:shadow-lg hover:-translate-y-0.5"
              key={studio.id}
            >
              <div>
                <div className="relative h-56 w-full">
                  <Image
                    src={studio.imageUrl ?? ""}
                    alt={studio.name}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>

                <div className="p-6">
                  <div className="flex items-start justify-between gap-2">
                    <h2 className="text-xl font-bold text-zinc-900">
                      {studio.name}
                    </h2>
                    <span className="shrink-0 rounded-lg bg-zinc-100 px-2.5 py-1 text-sm font-bold text-zinc-900">
                      ${studio.pricePerHour}/год
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-600">
                    {studio.description}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6">
                <Link
                  className="block w-full text-center rounded-xl bg-zinc-900 py-3 text-sm font-bold text-white transition-colors hover:bg-zinc-800"
                  href={`/studios/${studio.id}`}
                >
                  Забронювати слот →
                </Link>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
