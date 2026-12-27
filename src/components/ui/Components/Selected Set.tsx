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
import { SongPanel } from "./Song Panel";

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

  const [showAddSongPanel, setShowAddSongPanel] = useState(true);

  return (
    <>
      <div id="selected-set-section" className="flex flex-row gap-8">
        {showAddSongPanel && <SongPanel />}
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
