import { Input } from "../input";
// import { Button } from "../button";
import { Song, SongOptionTypeEnum } from "./Song Card";
import type { Id } from "../../../../convex/_generated/dataModel";
import { useGetSongs } from "../../../hooks/useGetSongs";
import { useSearchSongs } from "../../../hooks/useSearchSongs";
import { useState, useEffect } from "react";
import { api } from "../../../../convex/_generated/api";
import { useMutation, useQuery } from "convex/react";
import { useParams } from "react-router";
import { SongResultSmall } from "./Song Panel Result";
import { Button } from "../button";
import { ChevronLeft } from "lucide-react";

type SongPanelProps = {
  toggleSidebar: () => void;
};

export const SongPanel = ({ toggleSidebar }: SongPanelProps) => {
  const songs = useGetSongs();
  const { selectedSetId } = useParams();

  const [searchText, setSearchText] = useState("");
  const [submittedSearch, setSubmittedSearch] = useState("");
  const { searchQuery } = useSearchSongs(searchText);

  const setListTracks = useQuery(
    api.setListTracks.getSetListTracksBySetListId,
    selectedSetId ? { setListId: selectedSetId as Id<"setlists"> } : "skip",
  );

  const trackIdsInSet = () => {
    return new Set(setListTracks?.map((entry) => entry.trackId) ?? []);
  };

  // useEffect(() => {
  //   console.log("Track IDs in the set:", trackIdsInSet());
  // }, [setListTracks]);

  return (
    <div
      id="add-songs-panel"
      className="flex h-full min-h-0 w-72 shrink-0 flex-col overflow-hidden border-r-2 border-gray-200 p-4 pb-0"
      style={{
        borderRight: `1px solid #e5e7eb`,
      }}
    >
      <div
        id="top-section"
        className="flex flex-row justify-between items-center pb-2"
      >
        <p className="line-clamp-1 min-w-0 truncate pb-1 text-lg font-semibold">
          Add songs
        </p>
        <Button size="xs" variant="secondary" onClick={toggleSidebar}>
          <ChevronLeft />
        </Button>
      </div>
      <div className="shrink-0">
        <Input
          type="search"
          placeholder="Search for a song by name"
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              setSubmittedSearch(searchText);
            }
          }}
        />
      </div>

      <div className="mt-4 flex min-h-0 flex-1 flex-col gap-4 overflow-x-hidden overflow-y-auto pb-4">
        {(submittedSearch ? searchQuery : songs.getSongs)?.map((song) => (
          <SongResultSmall
            key={song._id}
            songId={song._id}
            title={song.title}
            artist={song.artist}
            bpm={song.bpm}
            setListId={selectedSetId}
            trackId={song._id}
            isSongInTheSet={trackIdsInSet().has(song._id)}
          />
        ))}
      </div>
    </div>
  );
};
