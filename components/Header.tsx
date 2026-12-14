import Link from "next/link";
import { logoutUser } from "@/app/actions/auth";
import { auth } from "@/auth";

export default async function Header() {
  const session = await auth();

  const userInitial = (
    session?.user?.name?.[0] ||
    session?.user?.email?.[0] ||
    "U"
  ).toUpperCase();

  return (
    <header className="sticky top-0 z-50 border-b border-zinc-200 bg-white/95 backdrop-blur-sm px-4 sm:px-6 lg:px-8">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between">
        <div className="flex items-center gap-8">
          <Link
            href="/"
            className="text-xl font-black tracking-tighter text-zinc-900"
          >
            STUDIO<span className="font-normal text-zinc-500">BOOK</span>
          </Link>

          <nav className="hidden md:flex items-center gap-6">
            <Link
              href="/"
              className="text-sm font-medium text-zinc-600 transition-colors hover:text-zinc-900"
            >
              Каталог студій
            </Link>
            {session?.user && (
              <Link
                href="/my-bookings"
                className="text-sm font-medium text-zinc-600 transition-colors hover:text-zinc-900"
              >
                Мої бронювання
              </Link>
            )}
          </nav>
        </div>

        {session?.user ? (
          <div className="flex items-center gap-3 sm:gap-4">
            <Link
              href="/my-bookings"
              className="md:hidden text-sm font-semibold text-zinc-600 hover:text-zinc-900"
            >
              Бронювання
            </Link>

            <div className="flex items-center gap-2.5 rounded-full border border-zinc-200 bg-zinc-50 py-1 pl-1.5 pr-3">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-zinc-900 text-xs font-bold text-white">
                {userInitial}
              </span>
              <span className="hidden sm:inline text-xs font-semibold text-zinc-800">
                {session.user.name || session.user.email}
              </span>
            </div>

            <form action={logoutUser}>
              <button
                type="submit"
                className="rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs font-semibold text-zinc-700 transition-colors hover:bg-zinc-100 hover:text-zinc-900 cursor-pointer"
              >
                Вийти
              </button>
            </form>
          </div>
        ) : (
          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              href="/login"
              className="rounded-lg px-3.5 py-2 text-sm font-semibold text-zinc-700 transition-colors hover:bg-zinc-100 hover:text-zinc-900"
            >
              Увійти
            </Link>
            <Link
              href="/register"
              className="rounded-lg bg-zinc-900 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-zinc-800"
            >
              Реєстрація
            </Link>
          </div>
        )}
      </div>
    </header>
  );
}
