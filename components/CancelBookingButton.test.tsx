import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import {
  render,
  screen,
  fireEvent,
  waitFor,
  cleanup,
} from "@testing-library/react";
import CancelBookingButton from "@/components/CancelBookingButton";
import { cancelBooking } from "@/app/actions/booking";
import { toast } from "sonner";

vi.mock("@/app/actions/booking", () => ({
  cancelBooking: vi.fn(),
}));

vi.mock("sonner", () => ({
  toast: {
    success: vi.fn(),
    error: vi.fn(),
  },
}));

describe("CancelBookingButton", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  afterEach(() => {
    cleanup();
  });

  it("calls cancelBooking and shows success toast on success", async () => {
    vi.mocked(cancelBooking).mockResolvedValue({ success: true });

    render(<CancelBookingButton bookingId="booking-123" />);
    const button = screen.getByRole("button", { name: "Скасувати" });

    fireEvent.click(button);

    await waitFor(() => {
      expect(cancelBooking).toHaveBeenCalledWith("booking-123");
      expect(toast.success).toHaveBeenCalledWith("Бронювання скасовано");
    });
  });

  it("shows error toast when cancelBooking returns an error", async () => {
    vi.mocked(cancelBooking).mockResolvedValue({
      success: false,
      error: "Немає доступу",
    });

    render(<CancelBookingButton bookingId="booking-999" />);
    const button = screen.getByRole("button", { name: "Скасувати" });

    fireEvent.click(button);

    await waitFor(() => {
      expect(cancelBooking).toHaveBeenCalledWith("booking-999");
      expect(toast.error).toHaveBeenCalledWith("Немає доступу");
      expect(toast.success).not.toHaveBeenCalled();
    });
  });
});
