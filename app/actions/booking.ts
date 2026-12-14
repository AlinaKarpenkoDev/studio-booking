"use server";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { auth } from "@/auth";

const createBookingSchema = z.object({
  studioId: z.string().uuid(),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Невірний формат дати"),
  hour: z.number().int().min(9).max(20),
  userName: z.string().min(2, "Ім'я має містити мінімум 2 символи"),
  userEmail: z.string().email("Введіть коректний Email"),
});

export type CreateBookingInput = z.infer<typeof createBookingSchema>;

export async function createBooking(input: CreateBookingInput) {
  const parsed = createBookingSchema.safeParse(input);
  if (!parsed.success) {
    return {
      success: false,
      error: parsed.error.issues[0].message,
    };
  }

  const { studioId, date, hour, userName, userEmail } = parsed.data;

  const bookingDate = new Date(`${date}T00:00:00.000Z`);
  const startTime = new Date(
    `${date}T${String(hour).padStart(2, "0")}:00:00.000Z`,
  );
  if (startTime <= new Date()) {
    return { success: false, error: "Час для бронювання вже минув" };
  }

  const endTime = new Date(
    `${date}T${String(hour + 1).padStart(2, "0")}:00:00.000Z`,
  );

  try {
    const session = await auth();
    const booking = await prisma.$transaction(
      async (tx) => {
        const existingBooking = await tx.booking.findFirst({
          where: {
            studioId,
            startTime: { lt: endTime },
            endTime: { gt: startTime },
          },
        });

        if (existingBooking) {
          throw new Error("На жаль, цей часовий слот уже зайнятий");
        }

        return await tx.booking.create({
          data: {
            studioId,
            date: bookingDate,
            startTime,
            endTime,
            userName,
            userEmail,
            userId: session?.user?.id ?? null,
          },
        });
      },
      {
        maxWait: 10000,
        timeout: 10000,
      },
    );

    revalidatePath(`/studios/${studioId}`);
    revalidatePath("/my-bookings");

    return { success: true, bookingId: booking.id };
  } catch (err) {
    return {
      success: false,
      error: err instanceof Error ? err.message : "Помилка при бронюванні",
    };
  }
}
export async function cancelBooking(bookingId: string) {
  try {
    const session = await auth();

    if (!session?.user?.id) {
      return { success: false, error: "Необхідно увійти в акаунт" };
    }

    const booking = await prisma.booking.findUnique({
      where: { id: bookingId },
    });

    if (!booking || booking.userId !== session.user.id) {
      return {
        success: false,
        error: "Бронювання не знайдено або немає доступу",
      };
    }

    await prisma.booking.delete({ where: { id: bookingId } });

    revalidatePath("/my-bookings");
    revalidatePath(`/studios/${booking.studioId}`);

    return { success: true };
  } catch (err) {
    return {
      success: false,
      error: err instanceof Error ? err.message : "Помилка при видаленні",
    };
  }
}
