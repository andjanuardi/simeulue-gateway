import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { fetchItinerary, saveItinerary } from "../../../core/db/api";
import { defaultItinerary } from "../data/itinerary";

export const itineraryKeys = {
  itinerary: ["itinerary"] as const,
};

export function useItinerary() {
  return useQuery({
    queryKey: itineraryKeys.itinerary,
    queryFn: fetchItinerary,
    initialData: defaultItinerary,
  });
}

export function useSaveItinerary() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: saveItinerary,
    onSuccess: (data) => qc.setQueryData(itineraryKeys.itinerary, data),
  });
}
