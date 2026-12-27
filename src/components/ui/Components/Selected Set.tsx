import { useParams } from "react-router";
import { api } from "../../../../convex/_generated/api";
import type { Doc, Id } from "../../../../convex/_generated/dataModel";
import { useQuery } from "convex/react";
import { Song, SongOptionTypeEnum } from "./Song";
import { Button } from "../button";
import { useState } from "react";
import { Field } from "@base-ui/react/field";
import { Input } from "../input";
import { useGetSongs } from "../../../hooks/useGetSongs";

export const SelectedSet = () => {
  const { selectedSetId } = useParams();

  const selectedSet = useQuery(api.setLists.getSetListById, {
    setListId: selectedSetId as Id<"setlists">,
  });

  const setListTracks = useQuery(
    api.setListTracks.getSetListTracksBySetListId,
    selectedSet
      ? {
          setListId: selectedSetId as Id<"setlists">,
        }
      : "skip",
  );

  const songs = useGetSongs();

  const [showAddSongPanel, setShowAddSongPanel] = useState(true);

  return (
    <>
      <div id="selected-set-section" className="flex flex-row gap-8">
        {showAddSongPanel && (
          <div
            id="add-songs-panel"
            className="flex flex-col gap-4 w-40 outline-1 p-4 h-full"
          >
            <p>Add songs</p>
            {/* <Field orientation="horizontal"> */}
            <Input type="search" placeholder="Search..." />
            <Button>Search</Button>
            {/* </Field> */}
            {songs.getSongs?.map((song) => (
              <Song
                key={song._id}
                songId={song._id}
                title={song.title}
                artist={song.artist}
                bpm={song.bpm}
                musicalKey={song.musicalKey}
                duration={song.durationMs}
                SongOptionType={SongOptionTypeEnum.Standalone}
              />
            ))}
          </div>
        )}
        <div id="selected-set-details" className="flex flex-col gap-4">
          <Button onClick={() => setShowAddSongPanel(!showAddSongPanel)}>
            Add song(s) to this set
          </Button>
          <h3>Selected Set: {selectedSetId ?? "None"}</h3>
          {<p>{selectedSet?.name}</p>}
          {/* <pre>{JSON.stringify(selectedSet, null, 2)}</pre> */}
          {setListTracks &&
            setListTracks.map((track) => (
              //   <p key={track._id}>{track.track.title}</p>
              <Song
                key={track._id}
                songId={track.track._id}
                title={track.track.title}
                artist={track.track.artist}
                bpm={track.track.bpm}
                musicalKey={track.track.musicalKey}
                duration={track.track.durationMs}
                cueIn={track.cueIn?.name}
                cueOut={track.cueOut?.name}
                SongOptionType={SongOptionTypeEnum.Track}
              />
            ))}
        </div>
      </div>
    </>
  );
};
