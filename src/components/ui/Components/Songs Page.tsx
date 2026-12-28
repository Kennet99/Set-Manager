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
    <div className="flex h-full min-h-0 flex-col overflow-hidden p-4 gap-8 justify-center">
      {/* <div className="shrink-0"> */}
      <Input
        placeholder="Search songs by title"
        value={searchText}
        onChange={(e) => setSearchText(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            setSubmittedSearch(searchText);
          }
        }}
      />
      {/* </div> */}
      <div className="min-h-0 flex-1 overflow-y-auto flex flex-col gap-4">
        {tracks?.map((track) => (
          <Song
            key={track._id}
            songId={track._id}
            title={track.title}
            artist={track.artist}
            bpm={track.bpm}
            musicalKey={track.musicalKey}
            duration={track.durationMs}
            onRemoveSongFromLibrary={() => deleteTrack({ trackId: track._id })}
            songOptionType={SongOptionTypeEnum.Standalone}
          />
        ))}
      </div>
    </div>
  );
};
