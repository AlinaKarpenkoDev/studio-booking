"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { registerUser } from "@/app/actions/auth";
import Link from "next/link";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isPending, setIsPending] = useState(false);

  const router = useRouter();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setIsPending(true);
    const res = await registerUser({ name, email, password });
    setIsPending(false);

    if (!res.success) {
      toast.error(res.error ?? "Помилка реєстрації");
    } else {
      toast.success("Акаунт створено! Тепер увійдіть");
      router.push("/login");
    }
  }

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-zinc-50 py-10 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-semibold text-zinc-600 transition-colors hover:text-zinc-900"
          >
            ← Повернутися до каталогу
          </Link>
        </div>

        <div className="mx-auto w-full max-w-md space-y-6">
          <div className="text-center">
            <h1 className="text-3xl font-extrabold tracking-tight text-zinc-900">
              Створити акаунт
            </h1>
            <p className="mt-2 text-sm text-zinc-500">
              Зберігайте історію бронювань та керуйте слотами онлайн
            </p>
          </div>
          <div className="rounded-3xl bg-white p-8 shadow-sm border border-zinc-200">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label
                  htmlFor="name"
                  className="block text-xs font-semibold uppercase tracking-wide text-zinc-600 mb-1.5"
                >
                  Ім&apos;я
                </label>
                <input
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Олена Коваленко"
                  type="text"
                  required
                  className="w-full rounded-xl border border-zinc-200 bg-zinc-50/50 px-4 py-3 text-sm text-zinc-900 placeholder:text-zinc-400 outline-none transition-all focus:border-zinc-900 focus:bg-white"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-xs font-semibold uppercase tracking-wide text-zinc-600 mb-1.5"
                >
                  Email
                </label>
                <input
                  id="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="olena@example.com"
                  type="email"
                  required
                  className="w-full rounded-xl border border-zinc-200 bg-zinc-50/50 px-4 py-3 text-sm text-zinc-900 placeholder:text-zinc-400 outline-none transition-all focus:border-zinc-900 focus:bg-white"
                />
              </div>

              <div>
                <label
                  htmlFor="password"
                  className="block text-xs font-semibold uppercase tracking-wide text-zinc-600 mb-1.5"
                >
                  Пароль
                </label>
                <input
                  id="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Мінімум 6 символів"
                  type="password"
                  required
                  className="w-full rounded-xl border border-zinc-200 bg-zinc-50/50 px-4 py-3 text-sm text-zinc-900 placeholder:text-zinc-400 outline-none transition-all focus:border-zinc-900 focus:bg-white"
                />
              </div>

              <button
                type="submit"
                disabled={
                  isPending || !name.trim() || !email.trim() || !password
                }
                className="w-full rounded-xl bg-zinc-900 py-3.5 text-sm font-bold text-white transition-all hover:bg-zinc-800 disabled:bg-zinc-200 disabled:text-zinc-400 disabled:cursor-not-allowed cursor-pointer"
              >
                {isPending ? "Створюємо акаунт..." : "Зареєструватися"}
              </button>
            </form>

            <div className="mt-4 pt-4 border-t border-zinc-100 text-center text-sm text-zinc-500">
              Вже є акаунт?{" "}
              <Link
                href="/login"
                className="font-bold text-zinc-900 underline-offset-4 hover:underline"
              >
                Увійти
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
