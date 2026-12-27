import { useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";

export const useSearchSongs = (title: string) => {
  const searchQuery = useQuery(
    api.tracks.searchTracksByTitle,
    title.length > 0 ? { title } : "skip",
  );
  return { searchQuery };
};
