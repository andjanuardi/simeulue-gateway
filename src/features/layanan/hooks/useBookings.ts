import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { createBooking, fetchBookings } from "../../../core/db/api";

export const bookingsKeys = {
  bookings: ["bookings"] as const,
};

export function useBookings() {
  return useQuery({
    queryKey: bookingsKeys.bookings,
    queryFn: fetchBookings,
  });
}

export function useCreateBooking() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: createBooking,
    onSuccess: () => qc.invalidateQueries({ queryKey: bookingsKeys.bookings }),
  });
}
