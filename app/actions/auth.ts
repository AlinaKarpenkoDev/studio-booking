"use server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";
import { signIn, signOut } from "@/auth";
import { AuthError } from "next-auth";

const registerSchema = z.object({
  name: z.string().min(2, "Ім'я має містити мінімум 2 символи"),
  email: z.string().email("Введіть коректний Email"),
  password: z.string().min(6, "Пароль має містити мінімум 6 символів"),
});

const loginSchema = z.object({
  email: z.string().email("Введіть коректний Email"),
  password: z.string().min(6, "Пароль має містити мінімум 6 символів"),
});

export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;

export async function registerUser(input: RegisterInput) {
  const parsed = registerSchema.safeParse(input);
  if (!parsed.success) {
    return {
      success: false,
      error: parsed.error.issues[0].message,
    };
  }

  const { name, email, password } = parsed.data;

  try {
    const existingUser = await prisma.user.findUnique({
      where: { email: email },
    });
    if (existingUser) {
      return { success: false, error: "Користувач з таким email вже існує" };
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await prisma.user.create({
      data: { name, email, password: hashedPassword },
    });

    return { success: true, userId: newUser.id };
  } catch (err) {
    return {
      success: false,
      error: err instanceof Error ? err.message : "Помилка при реєстрації",
    };
  }
}

export async function loginUser(input: LoginInput) {
  const parsed = loginSchema.safeParse(input);
  if (!parsed.success) {
    return {
      success: false,
      error: parsed.error.issues[0].message,
    };
  }

  try {
    await signIn("credentials", {
      email: parsed.data.email,
      password: parsed.data.password,
      redirect: false,
    });

    return { success: true };
  } catch (err) {
    if (err instanceof AuthError) {
      if (err.type === "CredentialsSignin") {
        return { success: false, error: "Невірний email або пароль" };
      }
      return { success: false, error: "Помилка авторизації" };
    }
    throw err;
  }
}

export async function logoutUser() {
  await signOut({ redirectTo: "/" });
}
