import { Song, SongOptionTypeEnum } from "./Song Card";
import { useMutation, useQuery } from "convex/react";
import { useState } from "react";
import { api } from "../../../../convex/_generated/api";
import { Input } from "../input";
import { useSearchSongs } from "../../../hooks/useSearchSongs";

export const SongsPage = () => {
  const allTracks = useQuery(api.tracks.getTracks);
  const deleteTrack = useMutation(api.tracks.deleteTrack);

  const [searchText, setSearchText] = useState("");
  const [submittedSearch, setSubmittedSearch] = useState("");
  const { searchQuery } = useSearchSongs(searchText);

  const tracks = submittedSearch ? searchQuery : allTracks;
  return (
    <>
      <Input
        placeholder="Search songs by title"
        value={searchText}
        onChange={(e) => {
          setSearchText(e.target.value);
        }}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            setSubmittedSearch(searchText);
          }
        }}
      />
      {tracks &&
        tracks.map((track) => {
          const {
            _id: trackId,
            title,
            artist,
            bpm,
            musicalKey,
            durationMs,
          } = track;
          return (
            <Song
              key={trackId}
              songId={trackId}
              title={title}
              artist={artist}
              bpm={bpm}
              musicalKey={musicalKey}
              duration={durationMs}
              onRemoveSongFromLibrary={() => deleteTrack({ trackId })}
              SongOptionType={SongOptionTypeEnum.Standalone}
            />
          );
        })}
    </>
  );
};
