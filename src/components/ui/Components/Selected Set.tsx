import { useParams } from "react-router";
import { api } from "../../../../convex/_generated/api";
import type { Doc, Id } from "../../../../convex/_generated/dataModel";
import { useQuery } from "convex/react";
import { Song, SongOptionTypeEnum } from "./Song Card";
import { Button } from "../button";
import { useState } from "react";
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
      <div
        id="selected-set-section"
        className="flex h-full min-h-0 flex-row overflow-hidden"
      >
        {showAddSongPanel && <SongPanel isSidebarVisible={showAddSongPanel} />}
        <div
          id="selected-set-details"
          className="flex min-h-0 min-w-0 flex-1 flex-col gap-4 overflow-y-auto p-8 overflow-y-scroll"
        >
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
                setListTrackId={track._id}
                songId={track.track._id}
                title={track.track.title}
                artist={track.track.artist}
                bpm={track.track.bpm}
                musicalKey={track.track.musicalKey}
                duration={track.track.durationMs}
                cueIn={track.cueIn?.name}
                cueOut={track.cueOut?.name}
                SongOptionType={SongOptionTypeEnum.Track}
                setListId={selectedSetId as Id<"setlists">}
              />
            ))}
        </div>
      </div>
    </>
  );
};
