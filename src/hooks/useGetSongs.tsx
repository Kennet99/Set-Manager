import { useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
// import { v } from "convex/values";

export const useGetSongs = () => {
  const getSongs = useQuery(api.tracks.getTracks);
  return { getSongs };
};
