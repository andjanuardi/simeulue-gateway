import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { fetchFavorites, toggleFavorite } from "../../../core/db/api";

export const favoritesKeys = {
  favorites: ["favorites"] as const,
};

export function useFavorites() {
  return useQuery({
    queryKey: favoritesKeys.favorites,
    queryFn: fetchFavorites,
  });
}

export function useToggleFavorite() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: toggleFavorite,
    onSuccess: (favorites) =>
      qc.setQueryData(favoritesKeys.favorites, favorites),
  });
}
