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

type SongPanelProps = {
  isSidebarVisible: boolean;
};

export const SongPanel = ({ isSidebarVisible }: SongPanelProps) => {
  const [showAddSongPanel, setShowAddSongPanel] = useState(isSidebarVisible);
  const songs = useGetSongs();
  const { selectedSetId } = useParams();

  const [searchText, setSearchText] = useState("");
  const [submittedSearch, setSubmittedSearch] = useState("");
  const { searchQuery } = useSearchSongs(searchText);

  const setListTracks = useQuery(
    api.setListTracks.getSetListTracksBySetListId,
    selectedSetId ? { setListId: selectedSetId as Id<"setlists"> } : "skip",
  );

  const addSongToSet = useMutation(api.setListTracks.addSongToSet);

  const trackIdsInSet = () => {
    return new Set(setListTracks?.map((entry) => entry.trackId) ?? []);
  };

  useEffect(() => {
    console.log("Track IDs in the set:", trackIdsInSet());
  }, [setListTracks]);

  const toggleSidebar = () => {
    setShowAddSongPanel(!showAddSongPanel);
  };

  return (
    <div
      id="add-songs-panel"
      className="flex flex-col gap-4 min-w-64 border-r-2 p-4 border-gray-200"
    >
      <p className="font-semibold text-lg">Add songs</p>
      {/* <Button onClick={toggleSidebar}>Toggle</Button> */}
      {/* <Field orientation="horizontal"> */}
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
      {/* </Field> */}
      {(submittedSearch ? searchQuery : songs.getSongs)?.map((song) => (
        // <Song
        //   key={song._id}
        //   songId={song._id}
        //   title={song.title}
        //   artist={song.artist}
        //   bpm={song.bpm}
        //   musicalKey={song.musicalKey}
        //   duration={song.durationMs}
        //   SongOptionType={SongOptionTypeEnum.Standalone}
        //   onAddSongToSet={({ setListId, trackId }) =>
        //     addSongToSet({
        //       setListId: setListId as Id<"setlists">,
        //       trackId: trackId as Id<"tracks">,
        //     })
        //   }
        //   setListId={selectedSetId}
        //   isInSongPanel={trackIdsInSet().has(song._id)}
        // />
        <SongResultSmall
          key={song._id}
          songId={song._id}
          title={song.title}
          artist={song.artist}
          bpm={song.bpm}
          onRemoveSongFromSet={({ setListId, trackId }) =>
            addSongToSet({
              setListId: setListId as Id<"setlists">,
              trackId: trackId as Id<"tracks">,
            })
          }
          setListId={selectedSetId}
          trackId={song._id}
          isSongInTheSet={trackIdsInSet().has(song._id)}
        />
      ))}
    </div>
  );
};
