"use client";
export default function Error({
  error,
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 px-4">
      <div className="w-full max-w-md rounded-2xl border border-red-200 bg-white p-8 text-center shadow-sm">
        <h2 className="text-xl font-bold text-zinc-900">
          Не вдалося завантажити каталог студій
        </h2>
        <p className="mt-2 text-sm text-zinc-500">
          {error.message || "Перевірте підключення до бази даних"}
        </p>
        <button
          onClick={() => reset()}
          className="mt-6 w-full rounded-xl bg-zinc-900 py-3 text-sm font-bold text-white transition-colors hover:bg-zinc-800 cursor-pointer"
        >
          Спробувати знову
        </button>
      </div>
    </div>
  );
}
